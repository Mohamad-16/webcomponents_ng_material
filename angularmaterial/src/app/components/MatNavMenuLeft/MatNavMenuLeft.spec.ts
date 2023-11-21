import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatNavMenuLeft } from './MatNavMenuLeft';

describe('MatNavMenuLeft', () => {
  let component: MatNavMenuLeft;
  let fixture: ComponentFixture<MatNavMenuLeft>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatNavMenuLeft]
    });
    fixture = TestBed.createComponent(MatNavMenuLeft);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
