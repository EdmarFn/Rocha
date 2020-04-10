import { TestBed } from '@angular/core/testing';

import { AnuncioProdutoService } from './anuncio-produto.service';

describe('AnuncioProdutoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AnuncioProdutoService = TestBed.get(AnuncioProdutoService);
    expect(service).toBeTruthy();
  });
});
