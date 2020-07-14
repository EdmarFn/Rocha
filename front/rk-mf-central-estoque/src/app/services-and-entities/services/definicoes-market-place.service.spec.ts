import { TestBed } from '@angular/core/testing';

import { DefinicoesMarketPlaceService } from './definicoes-market-place.service';

describe('DefinicoesMarketPlaceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: DefinicoesMarketPlaceService = TestBed.get(DefinicoesMarketPlaceService);
    expect(service).toBeTruthy();
  });
});
