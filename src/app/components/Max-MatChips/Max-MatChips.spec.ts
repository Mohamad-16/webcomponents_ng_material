import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxMatChipsComponent } from './Max-MatChips';

describe('MaxMatChipsComponent', () => {
  let component: MaxMatChipsComponent;
  let fixture: ComponentFixture<MaxMatChipsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaxMatChipsComponent]
    });
    fixture = TestBed.createComponent(MaxMatChipsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
