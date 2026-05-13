import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Truncate } from './truncate';

describe('Truncate', () => {
  let component: Truncate;
  let fixture: ComponentFixture<Truncate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Truncate],
    }).compileComponents();

    fixture = TestBed.createComponent(Truncate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
