import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxTab } from './MaxTab';

describe('MaxTab', () => {
  let component: MaxTab;
  let fixture: ComponentFixture<MaxTab>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MaxTab]
    });
    fixture = TestBed.createComponent(MaxTab);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
