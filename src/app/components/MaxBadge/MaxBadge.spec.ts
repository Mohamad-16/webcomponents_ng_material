import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxBadge } from './MaxBadge';

describe('MaxBadge', () => {
  let component: MaxBadge;
  let fixture: ComponentFixture<MaxBadge>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaxBadge]
    });
    fixture = TestBed.createComponent(MaxBadge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
