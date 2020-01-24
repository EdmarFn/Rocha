import { Metadata } from 'src/app/metadata';
import { BrainService } from 'src/app/services-and-entities/brain.service';
import { DadosAutenticacaoML } from './../entities/dados-autenticacao-ml';
import { Injectable, Inject } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';

@Injectable({
  providedIn: 'root'
})
export class DadosAutenticacaoMlService extends SpringBootService<DadosAutenticacaoML>{

  constructor(private brainService: BrainService,
    protected httpClient: HttpClient,
    @Inject('promiseUrlRkMsCentralMercadoLivre') private promiseUrlRkMsCentralMercadoLivre: Promise<string>) {
    super(promiseUrlRkMsCentralMercadoLivre, httpClient, Metadata);
  }

  protected getBrainService(): BrainServiceType {
    return this.brainService;
  }
  public obterNomeRecurso(): string {
    return 'dadosAutenticacao';
  }
  protected criarNovoT(): DadosAutenticacaoML {
    return new DadosAutenticacaoML();
  }

}
