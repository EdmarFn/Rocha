import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicCrudPrimitiveTypeComponent } from './magic-crud-primitive-type.component';

describe('MagicCrudInMemoryComponent', () => {
  let component: MagicCrudPrimitiveTypeComponent;
  let fixture: ComponentFixture<MagicCrudPrimitiveTypeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MagicCrudPrimitiveTypeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MagicCrudPrimitiveTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
