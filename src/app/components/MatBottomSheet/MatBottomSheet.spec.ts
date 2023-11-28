import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatBottomSheetComponent } from './MatBottomSheet';

describe('MatBottomSheetComponent', () => {
  let component: MatBottomSheetComponent;
  let fixture: ComponentFixture<MatBottomSheetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MatBottomSheetComponent]
    });
    fixture = TestBed.createComponent(MatBottomSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
