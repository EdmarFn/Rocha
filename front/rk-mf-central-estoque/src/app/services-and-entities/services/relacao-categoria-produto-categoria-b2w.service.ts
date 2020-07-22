import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { RelacaoCategoriaProdutoCategoriaB2W } from '../entities/relacao-categoria-produto-categoria-b2w';

@Injectable({
  providedIn: 'root'
})
export class RelacaoCategoriaProdutoCategoriaB2WService extends SpringBootService<RelacaoCategoriaProdutoCategoriaB2W> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'relacoesCategoriaProdutoCategoriaB2W';
  }
  public criarNovoT(): RelacaoCategoriaProdutoCategoriaB2W {
    return new RelacaoCategoriaProdutoCategoriaB2W();
  }

  constructor(@Inject('getUrlRkMsCentralB2WWhenLoaded') protected getUrlRkMsCentralB2WWhenLoaded: Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(getUrlRkMsCentralB2WWhenLoaded, httpClient, Metadata);

  }
}
