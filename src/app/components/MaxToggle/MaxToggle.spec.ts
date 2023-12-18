import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxToggle } from './MaxToggle';

describe('MaxToggle', () => {
  let component: MaxToggle;
  let fixture: ComponentFixture<MaxToggle>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxToggle]
    });
    fixture = TestBed.createComponent(MaxToggle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
