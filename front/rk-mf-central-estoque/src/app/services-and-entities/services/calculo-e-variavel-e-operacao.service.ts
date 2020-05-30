import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { CalculoEVariavelEOperacao } from '../entities/calculo-e-variavel-e-operacao';

@Injectable({
  providedIn: 'root'
})
export class CalculoEVariavelEOperacaoService extends SpringBootService<CalculoEVariavelEOperacao> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'calculoEVariavelEOperacao';
  }
  public criarNovoT(): CalculoEVariavelEOperacao {
    return new CalculoEVariavelEOperacao();
  }

  constructor(@Inject('promiseUrlCentralVendas') protected promiseUrlCentralVendas: Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(promiseUrlCentralVendas, httpClient, Metadata);

  }
}
