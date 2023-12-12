import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxRadio } from './MaxRadio';

describe('MaxRadio', () => {
  let component: MaxRadio;
  let fixture: ComponentFixture<MaxRadio>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxRadio]
    });
    fixture = TestBed.createComponent(MaxRadio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
