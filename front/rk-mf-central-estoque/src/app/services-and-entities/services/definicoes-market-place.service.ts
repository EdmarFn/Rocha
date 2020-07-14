import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { DefinicoesMarketPlace } from '../entities/definicoes-market-place';

@Injectable({
  providedIn: 'root'
})
export class DefinicoesMarketPlaceService extends SpringBootService<DefinicoesMarketPlace> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'definicoesMarketPlace';
  }
  public criarNovoT(): DefinicoesMarketPlace {
    return new DefinicoesMarketPlace();
  }
  constructor(@Inject('promiseUrlCentralVendas') protected promiseUrlCentralVendas: Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
super(promiseUrlCentralVendas, httpClient, Metadata);

}
}

