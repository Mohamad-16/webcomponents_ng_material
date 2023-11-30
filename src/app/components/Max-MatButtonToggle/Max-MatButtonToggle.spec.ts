import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxMatButtonToggleComponent } from './Max-MatButtonToggle';

describe('MaxMatButtonToggleComponent', () => {
  let component: MaxMatButtonToggleComponent;
  let fixture: ComponentFixture<MaxMatButtonToggleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaxMatButtonToggleComponent]
    });
    fixture = TestBed.createComponent(MaxMatButtonToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
