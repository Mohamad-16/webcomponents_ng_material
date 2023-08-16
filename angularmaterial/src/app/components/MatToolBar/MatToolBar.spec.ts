import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatToolBar } from './MatToolBar';

describe('MatToolBar', () => {
  let component: MatToolBar;
  let fixture: ComponentFixture<MatToolBar>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatToolBar]
    });
    fixture = TestBed.createComponent(MatToolBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
