import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { AtributoAnuncioProdutoML } from '../entities/atributo-anuncio-produto-ml';

@Injectable({
  providedIn: 'root'
})
export class AtributoAnuncioProdutoMLService extends SpringBootService<AtributoAnuncioProdutoML> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'atributosAnuncioProduto';
  }
  public criarNovoT(): AtributoAnuncioProdutoML {
    return new AtributoAnuncioProdutoML();
  }

  constructor(@Inject('getUrlRkMsCentralMercadoLivreWhenLoaded') private getUrlRkMsCentralMercadoLivreWhenLoaded: () => Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(getUrlRkMsCentralMercadoLivreWhenLoaded(), httpClient, Metadata);

  }
}
