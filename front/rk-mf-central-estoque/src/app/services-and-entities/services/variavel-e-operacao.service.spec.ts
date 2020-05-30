import { TestBed } from '@angular/core/testing';

import { VariavelEOperacaoService } from './variavel-e-operacao.service';

describe('VariavelEOperacaoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: VariavelEOperacaoService = TestBed.get(VariavelEOperacaoService);
    expect(service).toBeTruthy();
  });
});
