import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatProgressbarComponent } from './MatProgressbar';

describe('MatProgressbarComponent', () => {
  let component: MatProgressbarComponent;
  let fixture: ComponentFixture<MatProgressbarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatProgressbarComponent]
    });
    fixture = TestBed.createComponent(MatProgressbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
