import { TestBed } from '@angular/core/testing';

import { RelacaoCategoriaProdutoCategoriaB2wService } from './relacao-categoria-produto-categoria-b2w.service';

describe('RelacaoCategoriaProdutoCategoriaB2wService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: RelacaoCategoriaProdutoCategoriaB2wService = TestBed.get(RelacaoCategoriaProdutoCategoriaB2wService);
    expect(service).toBeTruthy();
  });
});
