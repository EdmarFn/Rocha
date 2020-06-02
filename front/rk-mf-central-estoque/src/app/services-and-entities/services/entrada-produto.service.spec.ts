import { TestBed } from '@angular/core/testing';

import { EntradaProdutoService } from './entrada-produto.service';

describe('EntradaProdutoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: EntradaProdutoService = TestBed.get(EntradaProdutoService);
    expect(service).toBeTruthy();
  });
});
