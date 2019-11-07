import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TokenMlManagerComponent } from './token-ml-manager.component';

describe('TokenMlManagerComponent', () => {
  let component: TokenMlManagerComponent;
  let fixture: ComponentFixture<TokenMlManagerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TokenMlManagerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TokenMlManagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
