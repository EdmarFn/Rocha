import { TestBed } from '@angular/core/testing';

import { RelacaoCategoriaProdutoCategoriaMlService } from './relacao-categoria-produto-categoria-ml.service';

describe('RelacaoCategoriaProdutoCategoriaMlService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: RelacaoCategoriaProdutoCategoriaMlService = TestBed.get(RelacaoCategoriaProdutoCategoriaMlService);
    expect(service).toBeTruthy();
  });
});
