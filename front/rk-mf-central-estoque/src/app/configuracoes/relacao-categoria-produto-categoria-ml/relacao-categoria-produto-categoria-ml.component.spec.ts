import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RelacaoCategoriaProdutoCategoriaMlComponent } from './relacao-categoria-produto-categoria-ml.component';

describe('RelacaoCategoriaProdutoCategoriaMlComponent', () => {
  let component: RelacaoCategoriaProdutoCategoriaMlComponent;
  let fixture: ComponentFixture<RelacaoCategoriaProdutoCategoriaMlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RelacaoCategoriaProdutoCategoriaMlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RelacaoCategoriaProdutoCategoriaMlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
