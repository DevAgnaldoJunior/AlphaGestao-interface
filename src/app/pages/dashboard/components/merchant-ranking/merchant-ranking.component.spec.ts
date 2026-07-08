import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MerchantRankingComponent } from './merchant-ranking.component';

describe('MerchantRankingComponent', () => {
  let component: MerchantRankingComponent;
  let fixture: ComponentFixture<MerchantRankingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MerchantRankingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MerchantRankingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
