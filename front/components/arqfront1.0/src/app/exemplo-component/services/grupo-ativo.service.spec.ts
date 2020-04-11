import { TestBed } from '@angular/core/testing';

import { GrupoAtivoService } from './grupo-ativo.service';

describe('GrupoAtivoService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: GrupoAtivoService = TestBed.get(GrupoAtivoService);
    expect(service).toBeTruthy();
  });
});
