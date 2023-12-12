import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxDatePicker } from './MaxDatePicker';

describe('MaxDatePicker', () => {
  let component: MaxDatePicker;
  let fixture: ComponentFixture<MaxDatePicker>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxDatePicker]
    });
    fixture = TestBed.createComponent(MaxDatePicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
