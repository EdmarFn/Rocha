import { BrainService } from './../brain.service';
import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { ClasseProduto } from 'src/app/services-and-entities/entities/classe-produto';
import { HttpClient } from '@angular/common/http';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';

@Injectable({
  providedIn: 'root'
})
export class ClassesProdutoService extends SpringBootService<ClasseProduto> {
  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): String {
    return 'classesProduto';

    // throw new Error("Method not implemented.");
  }
  public criarNovoT(): ClasseProduto {
    return new ClasseProduto();
  }

  constructor(@Inject('promiseUrlCentralEstoque') protected promiseUrlCentralEstoque: Promise<string>, protected httpClient: HttpClient, protected injector: Injector) {
    super(promiseUrlCentralEstoque, httpClient, Metadata);

  }
}
