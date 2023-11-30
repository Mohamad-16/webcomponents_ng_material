import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatInputComponent } from './Max-MatInput';

describe('MatInputComponent', () => {
  let component: MatInputComponent;
  let fixture: ComponentFixture<MatInputComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatInputComponent]
    });
    fixture = TestBed.createComponent(MatInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
