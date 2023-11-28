import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatInputAddonPrefixComponent } from './MatInputAddonPrefix';

describe('MatInputAddonPrefixComponent', () => {
  let component: MatInputAddonPrefixComponent;
  let fixture: ComponentFixture<MatInputAddonPrefixComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatInputAddonPrefixComponent]
    });
    fixture = TestBed.createComponent(MatInputAddonPrefixComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
