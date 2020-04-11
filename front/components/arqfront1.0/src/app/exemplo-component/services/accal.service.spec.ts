import { TestBed, inject } from '@angular/core/testing';

import { AccalService } from './accal.service';

describe('AccalService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AccalService]
    });
  });

  it('should be created', inject([AccalService], (service: AccalService) => {
    expect(service).toBeTruthy();
  }));
});
