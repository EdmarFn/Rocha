import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicCrudComponent } from './magic-crud.component';

describe('MagicCrudComponent', () => {
  let component: MagicCrudComponent;
  let fixture: ComponentFixture<MagicCrudComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MagicCrudComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MagicCrudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
