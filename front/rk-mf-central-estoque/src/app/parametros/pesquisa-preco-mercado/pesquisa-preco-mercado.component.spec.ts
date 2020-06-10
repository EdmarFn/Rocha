import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PesquisaPrecoMercadoComponent } from './pesquisa-preco-mercado.component';

describe('PesquisaPrecoMercadoComponent', () => {
  let component: PesquisaPrecoMercadoComponent;
  let fixture: ComponentFixture<PesquisaPrecoMercadoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PesquisaPrecoMercadoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PesquisaPrecoMercadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
