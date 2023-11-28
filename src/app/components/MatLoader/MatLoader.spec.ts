import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatLoaderComponent } from './MatLoader';

describe('MatLoaderComponent', () => {
  let component: MatLoaderComponent;
  let fixture: ComponentFixture<MatLoaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [MatLoaderComponent]
    });
    fixture = TestBed.createComponent(MatLoaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
