import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioClassesProdutoComponent } from './formulario-classes-produto.component';

describe('FormularioClassesProdutoComponent', () => {
  let component: FormularioClassesProdutoComponent;
  let fixture: ComponentFixture<FormularioClassesProdutoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FormularioClassesProdutoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FormularioClassesProdutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
