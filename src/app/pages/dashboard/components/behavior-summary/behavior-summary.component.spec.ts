import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BehaviorSummaryComponent } from './behavior-summary.component';

describe('BehaviorSummaryComponent', () => {
  let component: BehaviorSummaryComponent;
  let fixture: ComponentFixture<BehaviorSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BehaviorSummaryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BehaviorSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
