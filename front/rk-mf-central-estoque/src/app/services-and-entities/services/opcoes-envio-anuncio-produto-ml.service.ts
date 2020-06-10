import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { OpcoesEnvioAnuncioProdutoML } from '../entities/opcoes-envio-anuncio-produto-ml';


@Injectable({
  providedIn: 'root'
})
export class OpcoesEnvioAnuncioProdutoMlService extends SpringBootService<OpcoesEnvioAnuncioProdutoML> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'opcoesEnvioAnuncioProdutoML';
  }
  public criarNovoT(): OpcoesEnvioAnuncioProdutoML {
    return new OpcoesEnvioAnuncioProdutoML();
  }

  constructor(@Inject('getUrlRkMsCentralMercadoLivreWhenLoaded') private getUrlRkMsCentralMercadoLivreWhenLoaded: () => Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
    super(getUrlRkMsCentralMercadoLivreWhenLoaded(), httpClient, Metadata);

  }
}
