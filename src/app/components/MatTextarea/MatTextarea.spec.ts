import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatTextareaComponent } from './MatTextarea';

describe('MatTextareaComponent', () => {
  let component: MatTextareaComponent;
  let fixture: ComponentFixture<MatTextareaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatTextareaComponent]
    });
    fixture = TestBed.createComponent(MatTextareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
