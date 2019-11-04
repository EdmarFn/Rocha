import { Metadata } from 'src/app/metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { GrupoItens } from 'src/app/services-and-entities/entities/grupo-itens';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';

@Injectable({
  providedIn: 'root'
})
export class GrupoItensService extends SpringBootService<GrupoItens> {
  public obterNomeRecurso(): string {
    return 'grupoItens';
  }
  public criarNovoT(): GrupoItens {
    return new GrupoItens();
  }

  constructor(@Inject('urlCentralEstoque') protected urlCentralEstoque: string, protected httpClient: HttpClient, protected brainService: BrainService) {
    super(urlCentralEstoque, httpClient, brainService, Metadata);

  }
}
