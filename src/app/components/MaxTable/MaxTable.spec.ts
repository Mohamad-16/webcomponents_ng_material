import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaxTable } from './MaxTable';

describe('MaxTable', () => {
  let component: MaxTable;
  let fixture: ComponentFixture<MaxTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaxTable]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MaxTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
