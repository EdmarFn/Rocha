import { PaginaDeObjetos } from './../../commons/classes/pojos/PaginaDeObjetos';
import { Http } from '@angular/http';
import { Injectable, Inject } from '@angular/core';
import { GenericServiceReadOnly } from '../../commons/classes/core/generic.service.read-only';
import { Accal } from 'src/app/specific-commons/entities/Accal';

@Injectable({
  providedIn: 'root'
})
export class AccalService extends GenericServiceReadOnly<Accal> {

  constructor(@Inject('prefixoEnderecosRest') protected prefixoEnderecosRest: string, protected http: Http) {
    super(prefixoEnderecosRest, http);
  }

  criarNovoT() {
    return new Accal();
  }

  obterCodigosGrupoPorSituacaoAlienacao(situacaoAlienacao: string): Promise<Array<string>> {
      return this.http
        .get(this.prefixoEnderecosRest + this.obterNomeRecurso() + '/gruposDisponiveis/'+situacaoAlienacao)
        .toPromise()
        .then(
          res => {
            const codigos: Array<string>  = res.json();
            return codigos;
          },
          error => {
            this.getSubjectParaErroAoFazerLoadDeObjetos().next(error);
            throw error;
          }
        );
  }

  obterCodigosCotaPorCodigoGrupoESituacao(situacaoAlienacao: string, codigoGrupo: string): Promise<Array<string>> {
    return this.http
      .get(this.prefixoEnderecosRest + this.obterNomeRecurso() + '/cotasDisponiveis/'+situacaoAlienacao+"/"+codigoGrupo)
      .toPromise()
      .then(
        res => {
          const codigos: Array<string>  = res.json();
          return codigos;
        },
        error => {
          this.getSubjectParaErroAoFazerLoadDeObjetos().next(error);
          throw error;
        }
      );
}

obterChassisPorSituacaoAlienacaCodigoGrupoECodigoCota(situacao: string, codigoGrupo: string, codigoCota: string): Promise<Array<string>> {
  return this.http
    .get(this.prefixoEnderecosRest + this.obterNomeRecurso() + '/chassisDisponiveis/'+situacao+"/"+codigoGrupo+"/"+codigoCota)
    .toPromise()
    .then(
      res => {
        const chassis: Array<string>  = res.json();
        return chassis;
      },
      error => {
        this.getSubjectParaErroAoFazerLoadDeObjetos().next(error);
        throw error;
      }
    );
}

  obterNomeRecurso(): String {
    return 'accal';
  }

}
