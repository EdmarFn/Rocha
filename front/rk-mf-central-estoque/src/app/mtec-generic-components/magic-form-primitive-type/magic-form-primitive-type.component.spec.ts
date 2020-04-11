import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicFormPrimitiveTypeComponent } from './magic-form-primitive-type.component';

describe('MagicFormPrimitiveTypeComponent', () => {
  let component: MagicFormPrimitiveTypeComponent;
  let fixture: ComponentFixture<MagicFormPrimitiveTypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MagicFormPrimitiveTypeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MagicFormPrimitiveTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
