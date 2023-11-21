import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatInputAddonSuffixComponent } from './MatInputAddonSuffix';

describe('MatInputAddonSuffixComponent', () => {
  let component: MatInputAddonSuffixComponent;
  let fixture: ComponentFixture<MatInputAddonSuffixComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatInputAddonSuffixComponent]
    });
    fixture = TestBed.createComponent(MatInputAddonSuffixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
