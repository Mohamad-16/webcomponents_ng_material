import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatToggleComponent } from './MatToggle';

describe('MatToggleComponent', () => {
  let component: MatToggleComponent;
  let fixture: ComponentFixture<MatToggleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatToggleComponent]
    });
    fixture = TestBed.createComponent(MatToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
