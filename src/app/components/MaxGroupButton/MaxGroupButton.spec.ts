import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxButton } from './MaxButton';

describe('MaxButton', () => {
  let component: MaxButton;
  let fixture: ComponentFixture<MaxButton>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaxButton]
    });
    fixture = TestBed.createComponent(MaxButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
