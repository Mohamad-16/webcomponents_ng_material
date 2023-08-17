import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatTheming } from './MatTheming';

describe('MatTheming', () => {
  let component: MatTheming;
  let fixture: ComponentFixture<MatTheming>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatTheming]
    });
    fixture = TestBed.createComponent(MatTheming);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
