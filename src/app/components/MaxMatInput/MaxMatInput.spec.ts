import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxMatInput } from './MaxMatInput';

describe('MaxMatInput', () => {
  let component: MaxMatInput;
  let fixture: ComponentFixture<MaxMatInput>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxMatInput]
    });
    fixture = TestBed.createComponent(MaxMatInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
