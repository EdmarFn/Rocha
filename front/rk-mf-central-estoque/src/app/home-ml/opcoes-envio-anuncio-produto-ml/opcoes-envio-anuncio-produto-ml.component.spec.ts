import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OpcoesEnvioAnuncioProdutoMlComponent } from './opcoes-envio-anuncio-produto-ml.component';

describe('OpcoesEnvioAnuncioProdutoMlComponent', () => {
  let component: OpcoesEnvioAnuncioProdutoMlComponent;
  let fixture: ComponentFixture<OpcoesEnvioAnuncioProdutoMlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OpcoesEnvioAnuncioProdutoMlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OpcoesEnvioAnuncioProdutoMlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
