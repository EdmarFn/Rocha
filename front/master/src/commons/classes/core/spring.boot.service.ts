import { RepositoryMetadata } from './../../metadata-generator/repository-metadata';
import { MetadataClass } from '../../metadata-generator/metadata-class';
import { MetadataUtils } from 'src/commons/metadata-generator/metadata-utils';
import { ObjetoSpringDataRestIdentificavelENomeavel } from 'src/commons/interfaces/utils/ObjetoSpringDataRestIdentificavel';
import { UtilsArray } from './../uteis/UtilsArray';
import { UtilsSpringDataRest } from './../uteis/UtilsSpringDataRest';
import { Field } from '../../metadata-generator/field';
import { GenericService, Parametro } from './generic.service';
import { GrupoDeParametrosParaListagemLazy } from '../pojos/GrupoDeParametrosParaListagemLazy';
import { UtilsJson } from '../uteis/UtilsJson';
import { PaginaDeObjetos, InformacoesPaginacao } from '../pojos/PaginaDeObjetos';
import { ErroDescription } from './ErroDescription';
import { UtilsString } from '../uteis/UtilsString';
import { ObjetoSpringDataRest } from 'src/commons/interfaces/utils/ObjetoSpringDataRest';
import { PropertyWithTypeClassChangeable } from 'src/commons/interfaces/PropertyWithTypeClassChangeable';
import { forkJoin } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Identificavel } from 'src/commons/interfaces/utils/Identificavel';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';


interface RespostaSpringBootPaginacao<T extends ObjetoSpringDataRest> {
  _embedded: {
      objetos: T[]
  };
  page: {
      size: number,
      totalElements: number,
      totalPages: number,
      number: number
  };
}



interface RespostaSpringBoot<T> {
  _embedded: {
      objetos: T[]
  };
}





export abstract class SpringBootService<T extends ObjetoSpringDataRestIdentificavelENomeavel<any>> extends GenericService<T> {

  constructor(
    protected sufixoEnderecosRest: string,
    protected http: HttpClient,
    protected repositoryMetadata: RepositoryMetadata,
  ) {

    super(sufixoEnderecosRest, http);
  }

  protected abstract getBrainService(): BrainServiceType;

  obterPaginaDeObjetos(
    parametrosParaBusca: GrupoDeParametrosParaListagemLazy
  ): Promise<any> {


    const page: number = (+parametrosParaBusca.offSet / +parametrosParaBusca.limit);
    let parametrosParaBuscaSpringBoot = 'size=' + parametrosParaBusca.limit + '&page=' + page.toFixed(0);
    const parametrosOrdenacao = parametrosParaBusca.parametrosDeOrdenacao;
    parametrosOrdenacao.forEach(element => {
        parametrosParaBuscaSpringBoot = parametrosParaBuscaSpringBoot + '&sort=' + element;
    });



    const url = this.obterEnderecoParaBuscaPorPaginaDeObjetos() +
      '?' + parametrosParaBuscaSpringBoot;
    const getHttp = this.http.get<RespostaSpringBootPaginacao<T>>(
      url
    );

    return getHttp.toPromise().then(
      res => {
        const entidadeJson: RespostaSpringBootPaginacao<T> = res;
        const criarNovoT = this.criarNovoT;
        criarNovoT.bind(this);

        const paginaDeObjetos: PaginaDeObjetos<T> = new PaginaDeObjetos<T>();
        paginaDeObjetos.objetos = entidadeJson._embedded.objetos;
        paginaDeObjetos.informacoesDePaginacao = new InformacoesPaginacao();
        paginaDeObjetos.informacoesDePaginacao.total = entidadeJson.page.totalElements;
        paginaDeObjetos.informacoesDePaginacao.offset = entidadeJson.page.number;
        paginaDeObjetos.informacoesDePaginacao.limit = entidadeJson.page.size;
        const objetoRetorno = UtilsJson.criarListaDeObjetosPaginadosFromJSONDoMesmoTipo(
          paginaDeObjetos,
        criarNovoT
      );
        return objetoRetorno;
      },
      error => {
        const erroDescription: ErroDescription = {url, objetoEnviado: null, erro: error};
        this.getSubjectParaErroAoFazerLoadDeObjetos().next(erroDescription);
        throw error;
      }
    );
  }

  salvarPropertyesWithTypeClassChangeable(objetoPrincipal: T, properties: PropertyWithTypeClassChangeable[], resultado: T): Promise<Array<any>> {
    const promises = new Array<Promise<any>>();


    properties.forEach((property: PropertyWithTypeClassChangeable) => {
      const metadataUtils = MetadataUtils.get(this.repositoryMetadata);
      const metadataClass = metadataUtils.getClass(this.criarNovoT().constructor.name);
      const field = metadataUtils.getField(metadataClass, property.name);
      const novoValorComoIdentificavel = (property.novoValor as Identificavel<any>);
      const novoValorComoArray = (property.novoValor as Array<any>);
      if (novoValorComoIdentificavel.getId) {

      } else if (novoValorComoArray.forEach) {
        const genericClassOfArrayField = metadataUtils.getGenericTypeOfArrayField(field);
        if (!this.getBrainService() || !genericClassOfArrayField) {
          throw new Error('Objetos necessários para injetar service do field '
          + field.name
          + ' da classe '
          + this.criarNovoT().constructor.name
          + ' não pode ser obtido');
        }

        const serviceOfTypeOfArray: SpringBootService<any>
        = this.getBrainService().obterService(metadataUtils.getClass(genericClassOfArrayField));
        if (!serviceOfTypeOfArray) {
          throw new Error('Service com o tipo do field em questão não foi encontrado');
        }

        const promisesOfEachSaveOfArray = new Array<Promise<ObjetoSpringDataRest>>();
        novoValorComoArray.forEach(newItemInArray => {
          promisesOfEachSaveOfArray.push(serviceOfTypeOfArray.salvar(newItemInArray).then((resp: ObjetoSpringDataRest) => {
            if (!resp._links) {
              throw new Error('Objeto retornado após executar salvar não é do tipo ObjetoSpringDataRest');
            }
            return resp;
          }));

          // promisesOfEachSaveOfArray.push(this.http.post<ObjetoSpringDataRest>(resultado._links[property.name].href, newItemInArray).toPromise().then((objeto: ObjetoSpringDataRest) => {
          //   if (!objeto._links) {
          //     throw new Error('Objeto retornado após executar salvar não é do tipo ObjetoSpringDataRest');
          //   }
          //   return objeto;
          // }));

        });

        const promiseForkJoinFinal =
        forkJoin(promisesOfEachSaveOfArray).toPromise().then((objetosSpringDataRest: Array<ObjetoSpringDataRest>) => {
          const promisesInnerForkJoin = new Array<Promise<any>>();
          objetosSpringDataRest.forEach((objetoSpringDataRest: ObjetoSpringDataRest) => {
            promisesInnerForkJoin.push(
              this.salvarRelacaoHateoas(resultado._links[property.name].href, objetoSpringDataRest._links.self.href));
          });
          return forkJoin(promisesInnerForkJoin).toPromise();
        });
        promises.push(promiseForkJoinFinal);

      } else if (typeof property.novoValor === 'string') {
        const links = objetoPrincipal._links ? objetoPrincipal._links : resultado._links;
        const enderecoHateoas = property.enderecoHateoas ? property.enderecoHateoas : links[property.name].href;
        // if (links[property.name].href !== property.novoValor) {
        promises.push(this.salvarRelacaoHateoas(enderecoHateoas, property.novoValor));
        // }
      }


    });

    // properties.forEach((property: PropertyWithTypeClassChangeable) => {

    //   const links = objetoPrincipal._links ? objetoPrincipal._links : resultado._links;
    //   const enderecoHateoas = property.enderecoHateoas ? property.enderecoHateoas : links[property.name].href;
    //   if (links[property.name].href !== property.novoValor) {
    //     promises.push(this.http
    //     .put(enderecoHateoas, property.novoValor, {headers: {'Content-Type' : 'text/uri-list'}}).toPromise());
    //   }
    // });

    return forkJoin(promises).toPromise();
  }

  private salvarRelacaoHateoas(enderecoHateoas: any, novoValor: string) {
    return this.http
      .put(enderecoHateoas, novoValor, { headers: { 'Content-Type': 'text/uri-list' } }).toPromise();
  }

  obterPropriedadeDoObjetoViaHateoas(objeto: T, field: Field): Promise<ObjetoSpringDataRestIdentificavelENomeavel<any> | Array<ObjetoSpringDataRestIdentificavelENomeavel<any>>> {
    if (!objeto || !objeto._links || !objeto._links[field.name] || !objeto._links[field.name].href) {
        throw new Error('Parâmetros necessários para funcionalidade estão nulos');
    }

    return this.http.get<ObjetoSpringDataRest | RespostaSpringBoot<any>>(objeto._links[field.name].href)
    .toPromise()
    .then((objetoResp: ObjetoSpringDataRest | RespostaSpringBoot<any>) => {
      const metadataUtils = MetadataUtils.get(this.repositoryMetadata);
      if (metadataUtils.ifFieldIsArray(field)) {
        const objetoRespAsRespostaSpringBoot = objetoResp as RespostaSpringBoot<any>;
        const entidadesRetorno: Array<ObjetoSpringDataRestIdentificavelENomeavel<any>> = [];
        objetoRespAsRespostaSpringBoot._embedded.objetos.forEach(objetoInner => {
          const entidadeRetorno = (metadataUtils.getClass(metadataUtils.getGenericTypeOfArrayField(field)) as MetadataClass).newInstance();
          UtilsJson.fillFromJSON(entidadeRetorno, objetoInner);
          entidadesRetorno.push(entidadeRetorno);
        });
        return entidadesRetorno;
      } else {
        const entidade = metadataUtils.getClassInMetadataThatRepresentsTypeOfField(field).newInstance();
        UtilsJson.fillFromJSON(entidade, objetoResp);
        return entidade as ObjetoSpringDataRestIdentificavelENomeavel<any>;
      }
    });
  }

  incluir(objeto: T, flagMostrarMensagemSucesso: boolean = true): Promise<T> {

    const propertyesWithTypeClassChangeable: PropertyWithTypeClassChangeable[] =
      UtilsSpringDataRest.getPropertiesOfObjectWithTypeClass(this.repositoryMetadata, objeto, this.criarNovoT);

    Object.keys(objeto).forEach(key => {
      if (UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(propertyesWithTypeClassChangeable,
        (propertyWithTypeClassChangeable: PropertyWithTypeClassChangeable) => propertyWithTypeClassChangeable.name === key) !== -1) {
          objeto[key] = null;
        }
      });

    this.antesDeIncluirEAlterar(objeto);
    const url = this.obterUrlInclusao();
    return this.http
      .post(url, objeto)
      .toPromise()
      .then(
        resultado => {
          return this.afterUpdateObject(flagMostrarMensagemSucesso,
            objeto,
            resultado as T,
            propertyesWithTypeClassChangeable);
        },
        error => {
          const erroDescription: ErroDescription = {url, objetoEnviado: objeto, erro: error};
          this.getSubjectParaErroAoSalvarObjetos().next(erroDescription);
          throw error;
        }
      ) as any;
  }

  alterar(objeto: T, flagMostrarMensagemSucesso: boolean = true): Promise<T> {


    const propertyesWithTypeClassChangeable: PropertyWithTypeClassChangeable[] =
      UtilsSpringDataRest.getPropertiesOfObjectWithTypeClass(this.repositoryMetadata, objeto, this.criarNovoT);

    Object.keys(objeto).forEach(key => {
      if (UtilsArray.obterIndiceDoObjetoNaListaPorFuncaoDeComparacao(propertyesWithTypeClassChangeable,
        (propertyWithTypeClassChangeable: PropertyWithTypeClassChangeable) => propertyWithTypeClassChangeable.name === key) !== -1) {
          objeto[key] = null;
        }
      });

    this.antesDeIncluirEAlterar(objeto);
    const url = this.obterUrlAlteracao(objeto);
    return this.http
      .put(url, objeto)
      .toPromise()
      .then(
        resultado => {
          return this.afterUpdateObject(flagMostrarMensagemSucesso,
                                  objeto,
                                  resultado as T,
                                  propertyesWithTypeClassChangeable);
        },
        error => {
          const erroDescription: ErroDescription = {url, objetoEnviado: objeto, erro: error};
          this.getSubjectParaErroAoSalvarObjetos().next(erroDescription);
          throw error;
        }
      ) as any;
  }

  afterUpdateObject(flagMostrarMensagemSucessoParam: boolean,
                    objetoParam: T,
                    resultadoParam: T,
                    propertyesWithTypeClassChangeableParam: PropertyWithTypeClassChangeable[]): Promise<T> {
    return this.salvarPropertyesWithTypeClassChangeable(objetoParam, propertyesWithTypeClassChangeableParam, resultadoParam).then((resp: Array<any>) => {
      if (flagMostrarMensagemSucessoParam) {
        this.novoObjetoSalvoSubject.next(objetoParam);
      }
      return resultadoParam;
    });
  }

  public listarTodosAtivos() {
    return this.obterPorParametro({nome: 'flagAtivo', valor: true});
  }

  protected obterPorParametro(parametro: Parametro, flagDispararError404: boolean = false): Promise<T | Array<T>> {
    return this.obterPorParametros([parametro], flagDispararError404);
  }

  protected obterPorParametros(parametros: Array<Parametro>, flagDispararError404: boolean = false): Promise<T | Array<T>> {
    let endereco = this.obterEnderecoParaBuscaPorParametrosNoSpringBoot(parametros);
    parametros.forEach((parametro, index) => {
      if (index === 0) {
        endereco += '?' + parametro.nome + '=' + parametro.valor;
      } else {
        endereco += '&' + parametro.nome + '=' + parametro.valor;
      }
    });
    return this.toPromiseGetThatReturnArray(endereco, flagDispararError404);
  }

  protected obterEnderecoParaBuscaPorParametrosNoSpringBoot(parametros: Array<Parametro>) {
    let nomeMetodo = 'findBy';
    parametros.forEach((parametro: Parametro, index) => {
      if (index !== 0) {
        nomeMetodo += 'And';
      }

      nomeMetodo += UtilsString.toTitleCase(parametro.nome);
    });

    return this.sufixoEnderecosRest + this.obterNomeRecurso() + '/search/' + nomeMetodo;
  }

  protected toPromiseGetThatReturnArray(endereco: string, flagDispararError404: boolean): Promise<T[]> {
    return this.http
      .get<RespostaSpringBoot<T>>(endereco)
      .toPromise()
      .then(res => {
        const retornoBodyJson = res;
        const entidadesRetorno: Array<T> = this.obterInstancias((retornoBodyJson as RespostaSpringBoot<T>)._embedded.objetos);
        this.rodarPosLoad(entidadesRetorno);
        return entidadesRetorno;

      }, error => {
        if (error.status === 404) {
          console.error('[ERRO 404] ' + endereco);
        }
        if (flagDispararError404 || error.status !== 404) {
          const erroDescription: ErroDescription = { url: endereco, objetoEnviado: null, erro: error };
          this.getSubjectParaErroAoFazerLoadDeObjetos().next(erroDescription);
        }
        throw error;
      });
  }

  protected obterUrlAlteracao(objeto: T) {
    return this.sufixoEnderecosRest + this.obterNomeRecurso() + '/' + objeto.getId();
  }

}
