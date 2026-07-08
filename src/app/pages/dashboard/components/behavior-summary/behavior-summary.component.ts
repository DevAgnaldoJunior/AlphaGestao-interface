import {
  Component,
  Input
} from '@angular/core';

import {
  DashboardBehavior
} from '../../../../core/models/dashboard.model';


@Component({
  selector: 'app-behavior-summary',

  standalone: true,

  imports: [],

  templateUrl: './behavior-summary.component.html',

  styleUrl: './behavior-summary.component.css'
})
export class BehaviorSummaryComponent {

  @Input({
    required: true
  })
  behavior!: DashboardBehavior;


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