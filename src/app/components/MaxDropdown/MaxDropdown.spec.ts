import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxDropdown } from './MaxDropdown';

describe('MaxDropdown', () => {
  let component: MaxDropdown;
  let fixture: ComponentFixture<MaxDropdown>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxDropdown]
    });
    fixture = TestBed.createComponent(MaxDropdown);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
