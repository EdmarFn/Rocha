import { TestBed } from '@angular/core/testing';

import { OpcoesEnvioAnuncioProdutoMlService } from './opcoes-envio-anuncio-produto-ml.service';

describe('OpcoesEnvioAnuncioProdutoMlService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: OpcoesEnvioAnuncioProdutoMlService = TestBed.get(OpcoesEnvioAnuncioProdutoMlService);
    expect(service).toBeTruthy();
  });
});
