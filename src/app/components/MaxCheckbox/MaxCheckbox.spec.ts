import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxCheckbox } from './MaxCheckbox';

describe('MaxCheckbox', () => {
  let component: MaxCheckbox;
  let fixture: ComponentFixture<MaxCheckbox>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxCheckbox]
    });
    fixture = TestBed.createComponent(MaxCheckbox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
