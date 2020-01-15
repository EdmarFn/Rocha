import { HttpClient } from '@angular/common/http';
import { GrupoDeParametrosParaListagemLazyBuilder } from './../pojos/GrupoDeParametrosParaListagemLazyBuilder';
import { GenericService, Parametro } from './generic.service';
import { Identificavel } from '../../interfaces/utils/Identificavel';
/*
* @author edmar
* Para ser utilizado com a arqback 1.2
**/
export abstract class Service<T extends Identificavel<any>> extends GenericService<T> {
  constructor(
    protected sufixoEnderecosRest: string,
// tslint:disable-next-line: deprecation
    protected http: HttpClient
  ) {
    super(sufixoEnderecosRest, http);
  }

  protected obterEnderecoParaBuscaPorPaginaDeObjetos() {
    return this.sufixoEnderecosRest +
      this.obterNomeRecurso() + '/page';
  }

  public listarPorParametro(parametro: Parametro, flagDispararError404: boolean = false): Promise<T | Array<T>> {
    return this.listarPorParametros([parametro], flagDispararError404);
  }

  public listarPorParametros(parametros: Array<Parametro>, flagDispararError404: boolean = false): Promise<Array<T>> {
    let endereco = this.obterEnderecoParaListarPorParametros();

    parametros.forEach((parametro, index) => {
      parametro.nome = 'parametrosDeBusca';
      parametro.valor = GrupoDeParametrosParaListagemLazyBuilder.toParametroBusca(parametro.nome, parametro.valor);
    });

    parametros.forEach((parametro, index) => {
      if(index === 0) {
        endereco += "?" + parametro.nome+"="+parametro.valor;
      } else {
        endereco += "&"+parametro.nome+"="+parametro.valor;
      }
    });
    return <Promise<Array<T>>> this.toPromiseGetThatReturnArrayOrT(endereco, flagDispararError404);
  }



  protected obterEnderecoParaListarPorParametros() {
    return this.sufixoEnderecosRest +
      this.obterNomeRecurso() + '/list';
  }
}
