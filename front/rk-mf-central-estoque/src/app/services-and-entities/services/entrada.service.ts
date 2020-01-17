import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { Entrada } from '../entities/entrada';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';

@Injectable({
  providedIn: 'root'
})
export class EntradaService extends SpringBootService<Entrada> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'entrada';

    // throw new Error("Method not implemented.");
  }
  public criarNovoT(): Entrada {
    return new Entrada();
  }

  constructor(@Inject('promiseUrlCentralEstoque') protected promiseUrlCentralEstoque: Promise<string>, protected httpClient: HttpClient, protected injector: Injector) {
    super(promiseUrlCentralEstoque, httpClient, Metadata);

  }
}
