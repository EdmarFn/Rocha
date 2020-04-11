import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MagicCrudInMemoryComponent } from './magic-crud-in-memory.component';

describe('MagicCrudInMemoryComponent', () => {
  let component: MagicCrudInMemoryComponent;
  let fixture: ComponentFixture<MagicCrudInMemoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MagicCrudInMemoryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MagicCrudInMemoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
