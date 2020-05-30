import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { VariavelEOperacao } from '../entities/variavel-e-operacao';

@Injectable({
  providedIn: 'root'
})
export class VariavelEOperacaoService extends SpringBootService<VariavelEOperacao> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'variavelEOperacao';
  }
  public criarNovoT(): VariavelEOperacao {
    return new VariavelEOperacao();
  }

  constructor(@Inject('promiseUrlCentralVendas') protected promiseUrlCentralVendas: Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(promiseUrlCentralVendas, httpClient, Metadata);

  }
}

