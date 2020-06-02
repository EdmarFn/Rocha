import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { Fabricante } from '../entities/fabricante';


@Injectable({
  providedIn: 'root'
})
export class FabricanteService extends SpringBootService<Fabricante> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'fabricante';
  }
  public criarNovoT(): Fabricante {
    return new Fabricante();
  }

  constructor(@Inject('promiseUrlCentralEstoque') protected promiseUrlCentralEstoque: Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(promiseUrlCentralEstoque, httpClient, Metadata);

  }
}
