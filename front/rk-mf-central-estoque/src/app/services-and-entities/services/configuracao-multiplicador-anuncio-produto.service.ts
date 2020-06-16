import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { ConfiguracaoMultiplicadorAnuncioProduto } from '../entities/configuracao-multiplicador-anuncio-produto';

@Injectable({
  providedIn: 'root'
})
export class ConfiguracaoMultiplicadorAnuncioProdutoService extends SpringBootService<ConfiguracaoMultiplicadorAnuncioProduto> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'configuracoesMultiplicadorAnuncioProduto';
  }
  public criarNovoT(): ConfiguracaoMultiplicadorAnuncioProduto {
    return new ConfiguracaoMultiplicadorAnuncioProduto();
  }

  constructor(@Inject('getUrlRkMsCentralMercadoLivreWhenLoaded') private getUrlRkMsCentralMercadoLivreWhenLoaded: () => Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(getUrlRkMsCentralMercadoLivreWhenLoaded(), httpClient, Metadata);
  }

}
