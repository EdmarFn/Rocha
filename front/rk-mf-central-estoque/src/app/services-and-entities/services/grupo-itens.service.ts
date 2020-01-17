import { BrainService } from './../brain.service';
import { Metadata } from 'src/app/metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { GrupoItens } from 'src/app/services-and-entities/entities/grupo-itens';
import { HttpClient } from '@angular/common/http';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';

@Injectable({
  providedIn: 'root'
})
export class GrupoItensService extends SpringBootService<GrupoItens> {
  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'grupoItens';
  }
  public criarNovoT(): GrupoItens {
    return new GrupoItens();
  }

  constructor(@Inject('promiseUrlCentralEstoque') protected promiseUrlCentralEstoque: Promise<string>,
              protected httpClient: HttpClient, protected injector: Injector) {
    super(promiseUrlCentralEstoque, httpClient, Metadata);

  }
}
