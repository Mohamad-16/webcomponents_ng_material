import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxMenu } from './MaxMenu';

describe('MaxMenu', () => {
  let component: MaxMenu;
  let fixture: ComponentFixture<MaxMenu>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxMenu]
    });
    fixture = TestBed.createComponent(MaxMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
