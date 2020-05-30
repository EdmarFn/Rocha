import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VariavelEOperacaoCrudComponent } from './variavel-e-operacao-crud.component';

describe('VariavelEOperacaoCrudComponent', () => {
  let component: VariavelEOperacaoCrudComponent;
  let fixture: ComponentFixture<VariavelEOperacaoCrudComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VariavelEOperacaoCrudComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VariavelEOperacaoCrudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
