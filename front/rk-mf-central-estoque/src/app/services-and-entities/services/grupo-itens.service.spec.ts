import { TestBed } from '@angular/core/testing';

import { GrupoItensService } from './grupo-itens.service';

describe('GrupoItensService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: GrupoItensService = TestBed.get(GrupoItensService);
    expect(service).toBeTruthy();
  });
});
