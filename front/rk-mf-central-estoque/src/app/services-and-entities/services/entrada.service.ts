import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { Entrada } from '../entities/entrada';
import { BrainService } from '../brain.service';

@Injectable({
  providedIn: 'root'
})
export class EntradaService extends SpringBootService<Entrada> {
  public obterNomeRecurso(): string {
    return 'entrada';

    // throw new Error("Method not implemented.");
  }
  public criarNovoT(): Entrada {
    return new Entrada();
  }

  constructor(@Inject('urlCentralEstoque') protected urlCentralEstoque: string, protected httpClient: HttpClient, protected brainService: BrainService) {
    super(urlCentralEstoque, httpClient, brainService, Metadata);

  }
}
