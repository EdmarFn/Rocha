import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { PalavrasChavePesquisaPrecoMercado } from '../entities/palavras-chave-pesquisa-preco-mercado';

@Injectable({
  providedIn: 'root'
})
export class PalavrasChavePesquisaPrecoMercadoService extends SpringBootService<PalavrasChavePesquisaPrecoMercado> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'palavrasChavePesquisaPrecoMercado';
  }
  public criarNovoT(): PalavrasChavePesquisaPrecoMercado {
    return new PalavrasChavePesquisaPrecoMercado();
  }

  constructor(@Inject('promiseUrlCentralVendas') protected promiseUrlCentralVendas: Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(promiseUrlCentralVendas, httpClient, Metadata);

  }
}
