import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDirection } from './MatDirection';

describe('MatDirection', () => {
  let component: MatDirection;
  let fixture: ComponentFixture<MatDirection>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatDirection]
    });
    fixture = TestBed.createComponent(MatDirection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
