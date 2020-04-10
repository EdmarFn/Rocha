import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeMlComponent } from './home-ml.component';

describe('HomeMlComponent', () => {
  let component: HomeMlComponent;
  let fixture: ComponentFixture<HomeMlComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HomeMlComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeMlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
