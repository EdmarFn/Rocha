import { TestBed } from '@angular/core/testing';

import { AtributoProdutoService } from './atributo-produto.service';

describe('AtributoProdutoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AtributoProdutoService = TestBed.get(AtributoProdutoService);
    expect(service).toBeTruthy();
  });
});
