import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatAccordionComponent } from './MatAccordion';

describe('MatAccordionComponent', () => {
  let component: MatAccordionComponent;
  let fixture: ComponentFixture<MatAccordionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatAccordionComponent]
    });
    fixture = TestBed.createComponent(MatAccordionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
