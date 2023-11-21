import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatTable } from './MatTable';

describe('MatTable', () => {
  let component: MatTable;
  let fixture: ComponentFixture<MatTable>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatTable]
    });
    fixture = TestBed.createComponent(MatTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
