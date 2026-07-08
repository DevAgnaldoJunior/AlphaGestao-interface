import {
  Component,
  Input
} from '@angular/core';


export interface DistributionListItem {
  label: string;

  amount: number;

  percentage: number;

  transactions: number;
}


@Component({
  selector: 'app-distribution-list',

  standalone: true,

  imports: [],

  templateUrl: './distribution-list.component.html',

  styleUrl: './distribution-list.component.css'
})
export class DistributionListComponent {

  @Input({
    required: true
  })
  title = '';


  @Input({
    required: true
  })
  items: DistributionListItem[] = [];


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