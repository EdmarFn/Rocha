import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassesProdutoComponent } from './classes-produto.component';

describe('ClassesProdutoComponent', () => {
  let component: ClassesProdutoComponent;
  let fixture: ComponentFixture<ClassesProdutoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ClassesProdutoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ClassesProdutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
