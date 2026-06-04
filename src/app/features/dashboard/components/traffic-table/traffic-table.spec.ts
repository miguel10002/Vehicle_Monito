import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrafficTable } from './traffic-table';

describe('TrafficTable', () => {
  let component: TrafficTable;
  let fixture: ComponentFixture<TrafficTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrafficTable],
    }).compileComponents();

    fixture = TestBed.createComponent(TrafficTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
