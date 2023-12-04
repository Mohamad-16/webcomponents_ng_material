import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatMenuComponent } from './Max-MatMenu';

describe('MatMenuComponent', () => {
  let component: MatMenuComponent;
  let fixture: ComponentFixture<MatMenuComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatMenuComponent]
    });
    fixture = TestBed.createComponent(MatMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
