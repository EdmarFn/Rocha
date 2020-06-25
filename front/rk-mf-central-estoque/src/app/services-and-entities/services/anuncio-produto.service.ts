import { Metadata } from './../../metadata';
import { AnuncioProduto } from 'src/app/services-and-entities/entities/anuncio-produto';
import { Injectable, Injector, Inject } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { BrainService } from '../brain.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AnuncioProdutoService extends SpringBootService<AnuncioProduto> {

  constructor(@Inject('getUrlRkMsCentralMercadoLivreWhenLoaded') private getUrlRkMsCentralMercadoLivreWhenLoaded: () => Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
                super(getUrlRkMsCentralMercadoLivreWhenLoaded(), httpClient, Metadata);
              }

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }

  public obterNomeRecurso(): string {
    return 'anunciosProdutos';

    // throw new Error("Method not implemented.");
  }

  postarAnunciosAindaNaoPostados(): Promise<any> {
    return this.getUrlRkMsCentralMercadoLivreWhenLoaded().then(url => {
      return this.httpClient.get(url + 'ml/postarAnuncios').toPromise().then(response => response, error => {
        throw error;
      });
    });
  }

  deletarAnunciosClosed(): Promise<any> {
    return this.getUrlRkMsCentralMercadoLivreWhenLoaded().then(url => {
      return this.httpClient.get(url + 'ml/deletarAnunciosClosed').toPromise().then(response => response, error => {
        throw error;
      });
    });
  }

  public criarNovoT(): AnuncioProduto {
    return new AnuncioProduto();
  }
}

