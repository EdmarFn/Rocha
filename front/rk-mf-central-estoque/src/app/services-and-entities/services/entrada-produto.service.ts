import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { EntradaProduto } from '../entities/entrada-produto';

@Injectable({
  providedIn: 'root'
})
export class EntradaProdutoService extends SpringBootService<EntradaProduto> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'entradaProduto';
  }
  public criarNovoT(): EntradaProduto {
    return new EntradaProduto();
  }

  constructor(@Inject('promiseUrlCentralEstoque') protected promiseUrlCentralEstoque: Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(promiseUrlCentralEstoque, httpClient, Metadata);

  }
}
