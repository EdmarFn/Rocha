import { Http } from '@angular/http';
import { Injectable, Inject } from '@angular/core';
import { GenericService } from '../../commons/classes/core/generic.service';
import { ServiceThatGetByIdClienteSvs } from '../../commons/interfaces/core/service-that-get-by-id-clientesvs';
import { GrupoAtivo } from 'src/app/specific-commons/entities/GrupoAtivo';

@Injectable({
  providedIn: 'root'
})
export class GrupoAtivoService  extends GenericService<GrupoAtivo> {

  constructor(@Inject('prefixoEnderecosRest') protected prefixoEnderecosRest: string, protected http: Http) {
    super(prefixoEnderecosRest, http);
  }

  criarNovoT() {
    return new GrupoAtivo();
  }

  obterNomeRecurso(): String {
    return 'gruposAtivos';
  }


}
