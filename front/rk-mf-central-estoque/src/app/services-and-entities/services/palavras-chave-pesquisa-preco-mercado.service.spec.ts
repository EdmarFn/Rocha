import { TestBed } from '@angular/core/testing';

import { PalavrasChavePesquisaPrecoMercadoService } from './palavras-chave-pesquisa-preco-mercado.service';

describe('PalavrasChavePesquisaPrecoMercadoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: PalavrasChavePesquisaPrecoMercadoService = TestBed.get(PalavrasChavePesquisaPrecoMercadoService);
    expect(service).toBeTruthy();
  });
});
