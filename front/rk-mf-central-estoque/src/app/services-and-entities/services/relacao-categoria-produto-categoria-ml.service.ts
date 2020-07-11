import { Metadata } from './../../metadata';
import { Injectable, Inject, Injector } from '@angular/core';
import { SpringBootService } from 'src/commons/classes/core/spring.boot.service';
import { HttpClient } from '@angular/common/http';
import { BrainService } from '../brain.service';
import { BrainServiceType } from 'src/commons/interfaces/core/brain.service.type';
import { RelacaoCategoriaProdutoCategoriaMl } from '../entities/relacao-categoria-produto-categoria-ml';

@Injectable({
  providedIn: 'root'
})
export class RelacaoCategoriaProdutoCategoriaMlService extends SpringBootService<RelacaoCategoriaProdutoCategoriaMl> {

  protected getBrainService(): BrainServiceType {
    return this.injector.get(BrainService);
  }
  public obterNomeRecurso(): string {
    return 'relacoesCategoriaProdutoCategoriaML';
  }
  public criarNovoT(): RelacaoCategoriaProdutoCategoriaMl {
    return new RelacaoCategoriaProdutoCategoriaMl();
  }

  constructor(@Inject('getUrlRkMsCentralMercadoLivreWhenLoaded') private getUrlRkMsCentralMercadoLivreWhenLoaded: () => Promise<string>,
              protected httpClient: HttpClient,
              protected injector: Injector) {
super(getUrlRkMsCentralMercadoLivreWhenLoaded(), httpClient, Metadata);

}
}
