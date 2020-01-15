import { Inject } from "@angular/core";
import { Subject } from "rxjs";
import { PaginaDeObjetos } from "../pojos/PaginaDeObjetos";
import { UtilsJson } from "../uteis/UtilsJson";
import { ServiceComPaginacao } from "../../interfaces/core/service-with-paginacao.interface";
import { ServiceWithSubjectForCrud } from "../../interfaces/core/service-with-subject-for-crud.interface";
import { GrupoDeParametrosParaListagemLazy } from '../pojos/GrupoDeParametrosParaListagemLazy';
import { ServiceWithNomeRecurso } from '../../interfaces/core/service-with-nome-recurso';
import param from './../../../../node_modules/jquery-param/jquery-param';
import { HttpClient } from '@angular/common/http';

export abstract class GenericServiceReadOnly<T>
  implements
    ServiceComPaginacao,
    ServiceWithSubjectForCrud<any>,
    ServiceWithNomeRecurso {
  private novoObjetoSalvoSubject = new Subject<T>();
  private objetoRemovidoSubject = new Subject<T>();
  private erroRemocaoObjetoSubject = new Subject<T>();
  private erroAoSalvarObjetoSubject = new Subject<T>();
  private erroAoFazerLoadDeObjetosSubject = new Subject<T>();

  constructor(
    @Inject('sufixoEnderecosRest') protected sufixoEnderecosRest: string,
    protected http: HttpClient
  ) {}
  obterTodos() {
    return this.http
      .get<PaginaDeObjetos<T>>(this.sufixoEnderecosRest + this.obterNomeRecurso())
      .toPromise()
      .then(
        res => {
          const entidadeJson: PaginaDeObjetos<T> = res;
          const entidadesRetorno: Array<T> = this.obterInstancias(
            entidadeJson.objetos
          );
          this.rodarPosLoad(entidadesRetorno);
          return entidadesRetorno;
        },
        error => {
          this.getSubjectParaErroAoFazerLoadDeObjetos().next(error);
          throw error;
        }
      );
  }

  posLoad(entidade: T): void {
    this.depoisDeCarregarCadaEntidade(entidade);
  }

  rodarPosLoad(entidades: Array<T>) {
    // tslint:disable-next-line:no-unused-expression
    entidades &&
      entidades.forEach(entidade => {
        this.posLoad(entidade);
      });
  }

  obterInstancias(listaDeObjetosJson: Array<T>): Array<T> {
    const entidadesRetorno: Array<T> = new Array<T>();
    if (!listaDeObjetosJson) {
      return entidadesRetorno;
    }
    listaDeObjetosJson.forEach(objeto => {
      entidadesRetorno.push(
        this.obterNovaInstanciaComOsDadosDoObjetoReferencia(objeto)
      );
    });

    return entidadesRetorno;
  }

  obterPaginaDeObjetos(
    parametrosParaBusca: GrupoDeParametrosParaListagemLazy, service?: GenericServiceReadOnly<T>
  ): Promise<any> {
const _this = this ? this: service;

    const getHttp = _this.http.get<PaginaDeObjetos<T>>(
      _this.sufixoEnderecosRest +
        _this.obterNomeRecurso() +
        '/?' +
        _this.convertObjectToUrlParams(parametrosParaBusca)
    );

    return getHttp.toPromise().then(
      res => {
        const entidadeJson: PaginaDeObjetos<T> = res;
        const criarNovoT = _this.criarNovoT;
        criarNovoT.bind(_this);
        return UtilsJson.criarListaDeObjetosPaginadosFromJSONDoMesmoTipo(
          entidadeJson,
          criarNovoT
        );
      },
      error => {
        _this.getSubjectParaErroAoFazerLoadDeObjetos().next(error);
        throw error;
      }
    );
  }

  convertObjectToUrlParams(objeto: any): String {
    return decodeURIComponent(param(objeto))
      .split('[]')
      .join('');
  }

  getSubjectParaObjetosSalvos(): Subject<T> {
    return this.novoObjetoSalvoSubject;
  }
  getSubjectParaRemocaoDeObjetos(): Subject<T> {
    return this.objetoRemovidoSubject;
  }

  getSubjectParaErroAoSalvarObjetos(): Subject<T> {
    return this.erroAoSalvarObjetoSubject;
  }
  getSubjectParaErroAoExcluirObjetos(): Subject<T> {
    return this.erroRemocaoObjetoSubject;
  }

  getSubjectParaErroAoFazerLoadDeObjetos(): Subject<T> {
    return this.erroAoFazerLoadDeObjetosSubject;
  }

  protected obterNovaInstanciaComOsDadosDoObjetoReferencia(objetoReferencia: T) {
    const entidade = this.criarNovoT();
    UtilsJson.fillFromJSON(entidade, objetoReferencia);
    return entidade;
  }

  public abstract obterNomeRecurso(): String;

  protected depoisDeCarregarCadaEntidade(entidade: T): void {}

  protected abstract criarNovoT(): T;
}
