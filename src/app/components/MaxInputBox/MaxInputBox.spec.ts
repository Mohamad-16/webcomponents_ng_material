import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxInputBox } from './MaxInputBox';

describe('MaxInputBox', () => {
  let component: MaxInputBox;
  let fixture: ComponentFixture<MaxInputBox>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxInputBox]
    });
    fixture = TestBed.createComponent(MaxInputBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
