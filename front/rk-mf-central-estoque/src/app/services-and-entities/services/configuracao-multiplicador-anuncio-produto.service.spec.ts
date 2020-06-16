import { TestBed } from '@angular/core/testing';

import { ConfiguracaoMultiplicadorAnuncioProdutoService } from './configuracao-multiplicador-anuncio-produto.service';

describe('ConfiguracaoMultiplicadorAnuncioProdutoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ConfiguracaoMultiplicadorAnuncioProdutoService = TestBed.get(ConfiguracaoMultiplicadorAnuncioProdutoService);
    expect(service).toBeTruthy();
  });
});
