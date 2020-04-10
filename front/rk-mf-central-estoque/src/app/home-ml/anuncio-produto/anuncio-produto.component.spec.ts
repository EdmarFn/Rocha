import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AnuncioProdutoComponent } from './anuncio-produto.component';

describe('AnuncioProdutoComponent', () => {
  let component: AnuncioProdutoComponent;
  let fixture: ComponentFixture<AnuncioProdutoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AnuncioProdutoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AnuncioProdutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
