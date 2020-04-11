import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleTableGenericComponent } from './simple-table-generic.component';

describe('SimpleTableGenericComponent', () => {
  let component: SimpleTableGenericComponent;
  let fixture: ComponentFixture<SimpleTableGenericComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SimpleTableGenericComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SimpleTableGenericComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
