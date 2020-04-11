import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelBensAlienadosComponent } from './panel-bens-alienados.component';

describe('PanelBensAlienadosComponent', () => {
  let component: PanelBensAlienadosComponent;
  let fixture: ComponentFixture<PanelBensAlienadosComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PanelBensAlienadosComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PanelBensAlienadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
