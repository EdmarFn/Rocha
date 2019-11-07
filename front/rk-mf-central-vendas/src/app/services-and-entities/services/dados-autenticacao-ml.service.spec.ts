import { TestBed } from '@angular/core/testing';

import { DadosAutenticacaoMlService } from './dados-autenticacao-ml.service';

describe('DadosAutenticacaoMlService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: DadosAutenticacaoMlService = TestBed.get(DadosAutenticacaoMlService);
    expect(service).toBeTruthy();
  });
});
