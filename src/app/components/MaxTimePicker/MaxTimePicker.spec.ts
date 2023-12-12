import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxTimePicker } from './MaxTimePicker';

describe('MaxTimePicker', () => {
  let component: MaxTimePicker;
  let fixture: ComponentFixture<MaxTimePicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaxTimePicker]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MaxTimePicker);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
