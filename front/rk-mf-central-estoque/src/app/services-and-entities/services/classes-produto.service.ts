import { BrainService } from './../brain.service';
import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { ClasseProduto } from 'src/app/services-and-entities/entities/classe-produto';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ClassesProdutoService extends SpringBootService<ClasseProduto>{
  public obterNomeRecurso(): String {
    return 'classesProduto';

    // throw new Error("Method not implemented.");
  }
  public criarNovoT(): ClasseProduto {
    return new ClasseProduto();
  }

  constructor(@Inject('urlCentralEstoque') protected urlCentralEstoque: string, protected httpClient: HttpClient, protected brainService: BrainService) {
    super(urlCentralEstoque, httpClient, brainService, Metadata);

  }
}
