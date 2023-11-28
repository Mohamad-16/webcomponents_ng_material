import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatIconComponent } from './MatIcon';

describe('MatIconComponent', () => {
  let component: MatIconComponent;
  let fixture: ComponentFixture<MatIconComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatIconComponent]
    });
    fixture = TestBed.createComponent(MatIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
