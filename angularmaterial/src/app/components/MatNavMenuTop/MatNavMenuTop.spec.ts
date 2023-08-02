import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatNavMenuTop } from './MatNavMenuTop';

describe('MatNavMenuTop', () => {
  let component: MatNavMenuTop;
  let fixture: ComponentFixture<MatNavMenuTop>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatNavMenuTop]
    });
    fixture = TestBed.createComponent(MatNavMenuTop);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
