import { TestBed } from '@angular/core/testing';

import { CalculoEVariavelEOperacaoService } from './calculo-e-variavel-e-operacao.service';

describe('CalculoEVariavelEOperacaoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: CalculoEVariavelEOperacaoService = TestBed.get(CalculoEVariavelEOperacaoService);
    expect(service).toBeTruthy();
  });
});
