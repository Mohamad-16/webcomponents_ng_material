import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatPagination } from './MatPagination';

describe('MatPagination', () => {
  let component: MatPagination;
  let fixture: ComponentFixture<MatPagination>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatPagination]
    });
    fixture = TestBed.createComponent(MatPagination);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
