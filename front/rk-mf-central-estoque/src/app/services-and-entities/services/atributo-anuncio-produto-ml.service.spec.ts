import { TestBed } from '@angular/core/testing';

import { AtributoAnuncioProdutoMlService } from './atributo-anuncio-produto-ml.service';

describe('AtributoAnuncioProdutoMlService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AtributoAnuncioProdutoMlService = TestBed.get(AtributoAnuncioProdutoMlService);
    expect(service).toBeTruthy();
  });
});
