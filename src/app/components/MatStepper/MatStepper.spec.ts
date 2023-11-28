import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatStepper } from './MatStepper';

describe('MatStepper', () => {
  let component: MatStepper;
  let fixture: ComponentFixture<MatStepper>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatStepper]
    });
    fixture = TestBed.createComponent(MatStepper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
