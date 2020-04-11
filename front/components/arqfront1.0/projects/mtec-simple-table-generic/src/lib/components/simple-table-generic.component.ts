import { Distinguivel } from './../commons/interfaces/utils/Distinguivel';
import { Identificavel } from './../commons/interfaces/utils/Identificavel';
import { Cacheador } from '../commons/classes/core/cacheador';
import { PaginaDeObjetos } from '../commons/classes/pojos/PaginaDeObjetos';
import { GrupoDeParametrosParaListagemLazy } from '../commons/classes/pojos/GrupoDeParametrosParaListagemLazy';
import { GrupoDeParametrosParaListagemLazyBuilder } from '../commons/classes/pojos/GrupoDeParametrosParaListagemLazyBuilder';
import { TipoOrdenacao } from '../commons/enums/TipoOrdenacao';
import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  Inject,
  ChangeDetectorRef,
  OnChanges
} from '@angular/core';
import { ConfiguracaoColuna } from '../utils/ConfiguracaoColuna';
import { ServiceComPaginacaoESubjects } from '../commons/interfaces/core/service-com-paginacao-e-subjects.interface';
import { UtilsArray } from '../commons/classes/uteis/UtilsArray';
import { UtilsObjeto } from '../commons/classes/uteis/UtilsObjeto';

interface ContainerPromisesCacheador {
  idObjeto: any;
  nomeColuna: string;
  promise: Promise<string> | string;
}

interface ParametrosEntradaCacheador {
  objeto: Identificavel<any> | Distinguivel;
  nomeColuna: string;
}

@Component({
  selector: 'mt-simple-table-generic',
  templateUrl: './simple-table-generic.component.html',
  styleUrls: ['./simple-table-generic.component.css']
})
export class SimpleTableGenericComponent implements OnInit {
  @Input() colunas: Array<ConfiguracaoColuna>;
  @Input() private objetos: Array<any>;
  @Input() private filtro: any;
  @Input() public sortMode: 'multiple' | 'single' = 'multiple';
  @Input() private parametrosBuscaPadrao: String[];
  @Input() private disableAutomaticSearch = false;
  private enableSearch = true;
  public bodyDisabled = false;
  private cacheador: Cacheador<ParametrosEntradaCacheador, ContainerPromisesCacheador>;

  @Input() public functionToGetColorOfLine: (objeto: any) => string;
  private timerLoad: { lastCallMillis: number } = { lastCallMillis: 0 };
  public nomeCampoOrderDefault: String = null;
  private totalDeObjetos: number;
  public isLazy = true;
  @Input() serviceComPaginacao: ServiceComPaginacaoESubjects;
  @Output() whenObjetoSelecionado: EventEmitter<any>;
  @Output() whenCarregarOutraPaginaDeObjetos: EventEmitter<
    any
  > = new EventEmitter<any>();
  public paginaAtiva = 1;
  public recarregarTabela: (filtro?: any) => Promise<PaginaDeObjetos<any>>;
  private _linhaSelecionada: any;

  constructor(
    @Inject('customCurrencyMaskConfig') private currencyMaskConfig,
    private changeDetector: ChangeDetectorRef
  ) {
    this.whenObjetoSelecionado = new EventEmitter<any>();
  }

  isPromise(objeto) {
    return UtilsObjeto.isPromise(objeto);
  }

  getCacheador(newItem: (parametrosEntrada: ParametrosEntradaCacheador) => ContainerPromisesCacheador) {
    if (!this.cacheador) {
      this.cacheador = new Cacheador<ParametrosEntradaCacheador, ContainerPromisesCacheador>(newItem, (objeto1, objeto2) => {
        if (!objeto1 || !objeto2 || !objeto2.objeto) {
          throw new Error('Objeto recebido na hora de criar um item no cacheador está nulo');
        } else if (!objeto1.idObjeto
          || (!(objeto2.objeto as Identificavel<any>).getId && !(objeto2.objeto as Distinguivel).getValorDistinto
          && objeto2.objeto.constructor.name !== 'String' && objeto2.objeto.constructor.name !== 'Number')) {
          throw new Error('Objeto recebido na hora de criar um item no '
          + 'cacheador não possui implementação da função que obtém o id e nem a que obtém um valor distinto.');
        } else if (!objeto1.nomeColuna || !objeto2.nomeColuna) {
          throw new Error('Objeto recebido na hora de criar um item '
          + 'no cacheador não possui implementação da função que obtém o nome da coluna');
        }

        return objeto1 && objeto2 && objeto2.objeto
              && objeto1.idObjeto === this.obterIdDaLinha(objeto2.objeto) && objeto1.nomeColuna === objeto2.nomeColuna;
      });
    }

    return this.cacheador;
  }

  ngOnInit() {
    this.enableSearch = !this.disableAutomaticSearch;
    if (this.objetos) {
      this.isLazy = false;
      if (this.disableAutomaticSearch === true) {
        throw new Error(
          'disableAutomaticSearch não pode ser utilizado em tabelas de load em memória, somente em load lazy'
        );
      }
    }

    if (this.isLazy) {
      this.serviceComPaginacao &&
        this.serviceComPaginacao
          .getSubjectParaObjetosSalvos()
          .subscribe(
            objetoSalvo => this.recarregarTabela && this.recarregarTabela()
          );
      this.serviceComPaginacao &&
        this.serviceComPaginacao
          .getSubjectParaRemocaoDeObjetos()
          .subscribe(
            objetoRemovido => this.recarregarTabela && this.recarregarTabela()
          );
    }

    this.carregarNomeCampoOrderDefault();
  }

  search() {
    this.enableSearch = true;
    const promise = this.recarregarTabela();
    if (promise) {
      promise.then(response => {
        this.enableSearch = !this.disableAutomaticSearch;
      });
    } else {
      this.enableSearch = !this.disableAutomaticSearch;
    }
  }

  carregarNomeCampoOrderDefault() {
    const indice = UtilsArray.obterIndiceDoObjetoNaLista(
      this.colunas,
      'isDefaultOrder',
      true
    );
    this.nomeCampoOrderDefault =
      indice !== -1 ? this.colunas[indice].nameField : null;
  }

  get linhaSelecionada() {
    return this._linhaSelecionada;
  }

  set linhaSelecionada(linhaSelecionada: any) {
    this._linhaSelecionada = linhaSelecionada;
    this.whenObjetoSelecionado &&
      this.whenObjetoSelecionado.emit(this._linhaSelecionada);
  }

  getObjetos() {
    return this.objetos ? this.objetos : [];
  }

  getColunas(): Array<ConfiguracaoColuna> {
    return this.colunas;
  }

  getTotalDeObjetos() {
    return !this.isLazy
      ? this.objetos
        ? this.objetos.length
        : 0
      : this.totalDeObjetos;
  }

  getConteudoColuna(
    nameField: string | ((item) => string | Promise<string>),
    rowData, nomeColuna: string
  ) {
    if (typeof nameField === 'function') {
      const newItem = (parametros: ParametrosEntradaCacheador) => {
        if (!parametros
          || !parametros.objeto
          || ((!(parametros.objeto as Distinguivel).getValorDistinto
          || !(parametros.objeto as Distinguivel).getValorDistinto())
          && (!(parametros.objeto as Identificavel<any>).getId
          || !(parametros.objeto as Identificavel<any>).getId())
          && parametros.objeto.constructor.name !== 'String'
          && parametros.objeto.constructor.name !== 'Number'
          )) {
          throw new Error('Id do objeto utilizado nos parametros de entrada para o cacheador está nulo e o objeto não é um tipo primitivo');
        } else if (!nomeColuna) {
          throw new Error('Nome da coluna utilizado nos parametros de entrada para o cacheador está nulo');
        } else if (!nameField) {
          throw new Error('Função utilizada nos parametros de entrada para o cacheador está nula');
        }

        let idDaLinha = this.obterIdDaLinha(parametros.objeto);

        return {
          idObjeto: idDaLinha,
          nomeColuna,
          promise: nameField(parametros.objeto)
        };
      };
      return this.getCacheador(newItem).get({objeto: rowData, nomeColuna}).promise;
    } else {
      return UtilsObjeto.obterValorDeUmaPropriedadeNoObjeto(rowData, nameField);
    }
  }

  private obterIdDaLinha(objeto: any) {
    let idObjeto = null;
    if ((objeto as Identificavel<any>).getId
      && (objeto as Identificavel<any>).getId()) {
      idObjeto = (objeto as Identificavel<any>).getId();
    }
    else if ((objeto as Distinguivel).getValorDistinto && (objeto as Distinguivel).getValorDistinto()) {
      idObjeto = (objeto as Distinguivel).getValorDistinto();
    }
    else {
      idObjeto = objeto;
    }
    return idObjeto;
  }

  seAlgumaColunaTemPesquisa(configColunas: Array<ConfiguracaoColuna>) {
    if (!configColunas) {
      return false;
    }
    for (let index = 0; index < configColunas.length; index++) {
      const configColuna: ConfiguracaoColuna = configColunas[index];
      if (configColuna.typeSearch) {
        return true;
      }
    }

    return false;
  }

  onLoadOutraPaginaDeObjetosInSomeMillisIfNotHasOtherCall(event) {
    const millisToCall = 650;
    this.timerLoad.lastCallMillis = new Date().getTime();
    setTimeout(() => {
      const millisAtual = new Date().getTime();
      if (this.timerLoad.lastCallMillis <= millisAtual - millisToCall) {
        this.onLoadOutraPaginaDeObjetos(event);
      }
    }, millisToCall);
  }

  onLoadOutraPaginaDeObjetos(event): Promise<PaginaDeObjetos<any>> {
    this.recarregarTabela = filtro => {
      this.cacheador = null;
      filtro && this.aplicarFiltro(event, filtro);
      return this.onLoadOutraPaginaDeObjetos(event);
    };

    if (!this.enableSearch) {
      return;
    }

    // tslint:disable-next-line: no-unused-expression
    this.filtro && this.aplicarFiltro(event, this.filtro);
    this.whenCarregarOutraPaginaDeObjetos.emit(event);
    if (this.serviceComPaginacao) {
      return this.serviceComPaginacao
        .obterPaginaDeObjetos(
          this.construirGrupoDeParametrosParaListagemLazyPorEvent(event)
        )
        .then(paginaDeObjetos => {
          this.totalDeObjetos = (<PaginaDeObjetos<any>>(
            paginaDeObjetos
          )).informacoesDePaginacao.total;
          this.objetos = (<PaginaDeObjetos<any>>paginaDeObjetos).objetos;
          this.changeDetector.detectChanges();

          return paginaDeObjetos;
        });
    } else {
      return null;
    }
  }

  aplicarFiltro(event, filtro: any) {
    filtro &&
      Object.keys(filtro).forEach(key => {
        event.filters[key] = { value: filtro[key] };
      });
  }

  seCondicaoIsFunction(condicao) {
    return typeof condicao === 'function';
  }

  getCurrencyMaskConfig() {
    return this.currencyMaskConfig;
  }

  construirGrupoDeParametrosParaListagemLazyPorEvent(
    event
  ): GrupoDeParametrosParaListagemLazy {
    const builderGrupoDeParametrosParaRetorno: GrupoDeParametrosParaListagemLazyBuilder = GrupoDeParametrosParaListagemLazyBuilder.new()
      .setLimit(event.rows ? event.rows : 0)
      .setOffSet(event.first ? event.first : 0);
    event &&
      event.filters &&
      Object.keys(event.filters).forEach(key => {
        builderGrupoDeParametrosParaRetorno.addParametroBusca(
          key,
          event.filters[key].value
        );
      });
    event &&
      event.multiSortMeta &&
      event.multiSortMeta.forEach(metaSort => {
        metaSort.field &&
          builderGrupoDeParametrosParaRetorno.addParametroOrdenacao(
            metaSort.field,
            metaSort.order == 1 ? TipoOrdenacao.ASC : TipoOrdenacao.DESC
          );
      });

    if (event && event.sortField) {
      const sortOrder: number = +event.sortOrder;
      builderGrupoDeParametrosParaRetorno.addParametroOrdenacao(
        event.sortField,
        event.sortOrder == 1 ? TipoOrdenacao.ASC : TipoOrdenacao.DESC
      );
    }

    const grupoDeParametrosRetorno = builderGrupoDeParametrosParaRetorno.build();
    if (this.parametrosBuscaPadrao && this.parametrosBuscaPadrao.length > 0) {
      grupoDeParametrosRetorno.parametrosDeBusca = grupoDeParametrosRetorno.parametrosDeBusca.concat(
        this.parametrosBuscaPadrao
      );
    }
    return grupoDeParametrosRetorno;
  }
}
