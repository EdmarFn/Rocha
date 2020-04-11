import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioDadosBensAlinadosComponent } from './formulario-dados-bens-alinados.component';

describe('FormularioDadosBensAlinadosComponent', () => {
  let component: FormularioDadosBensAlinadosComponent;
  let fixture: ComponentFixture<FormularioDadosBensAlinadosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FormularioDadosBensAlinadosComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FormularioDadosBensAlinadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
