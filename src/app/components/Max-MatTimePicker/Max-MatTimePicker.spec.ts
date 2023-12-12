import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxMatTimePickerComponent } from './Max-MatTimePicker';

describe('MaxMatTimePickerComponent', () => {
  let component: MaxMatTimePickerComponent;
  let fixture: ComponentFixture<MaxMatTimePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaxMatTimePickerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MaxMatTimePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
