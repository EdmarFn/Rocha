import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SelecaoCentralComponent } from './selecao-central.component';

describe('SelecaoCentralComponent', () => {
  let component: SelecaoCentralComponent;
  let fixture: ComponentFixture<SelecaoCentralComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SelecaoCentralComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SelecaoCentralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
