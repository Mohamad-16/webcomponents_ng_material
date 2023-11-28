import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatSideNav } from './MatSideNav';

describe('MatSideNav', () => {
  let component: MatSideNav;
  let fixture: ComponentFixture<MatSideNav>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatSideNav]
    });
    fixture = TestBed.createComponent(MatSideNav);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
