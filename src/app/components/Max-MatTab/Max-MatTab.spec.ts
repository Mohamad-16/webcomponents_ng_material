import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatTab } from './Max-MatTab';

describe('MatTab', () => {
  let component: MatTab;
  let fixture: ComponentFixture<MatTab>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatTab]
    });
    fixture = TestBed.createComponent(MatTab);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
