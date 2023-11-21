import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDropdownComponent } from './MatDropdown';

describe('MatDropdownComponent', () => {
  let component: MatDropdownComponent;
  let fixture: ComponentFixture<MatDropdownComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatDropdownComponent]
    });
    fixture = TestBed.createComponent(MatDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
