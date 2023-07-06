import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatBadgeComponent } from './MatBadge';

describe('MatBadgeComponent', () => {
  let component: MatBadgeComponent;
  let fixture: ComponentFixture<MatBadgeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatBadgeComponent]
    });
    fixture = TestBed.createComponent(MatBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
