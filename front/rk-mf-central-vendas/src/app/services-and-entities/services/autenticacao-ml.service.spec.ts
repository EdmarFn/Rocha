import { TestBed } from '@angular/core/testing';

import { AutenticacaoMlService } from './autenticacao-ml.service';

describe('AutenticacaoMlService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: AutenticacaoMlService = TestBed.get(AutenticacaoMlService);
    expect(service).toBeTruthy();
  });
});
