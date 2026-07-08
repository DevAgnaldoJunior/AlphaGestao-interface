import {
  Component,
  Input
} from '@angular/core';

import {
  MerchantRanking
} from '../../../../core/models/dashboard.model';


@Component({
  selector: 'app-merchant-ranking',

  standalone: true,

  imports: [],

  templateUrl: './merchant-ranking.component.html',

  styleUrl: './merchant-ranking.component.css'
})
export class MerchantRankingComponent {

  @Input({
    required: true
  })
  merchants: MerchantRanking[] = [];


  formatCurrency(
    value: number
  ): string {

    return new Intl.NumberFormat(
      'pt-BR',
      {
        style: 'currency',

        currency: 'BRL'
      }
    ).format(value);
  }

}