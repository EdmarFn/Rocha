import { TestBed } from '@angular/core/testing';

import { ClassesProdutoService } from './classes-produto.service';

describe('ClassesProdutoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ClassesProdutoService = TestBed.get(ClassesProdutoService);
    expect(service).toBeTruthy();
  });
});
