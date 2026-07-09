import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  InvoiceListItem
} from '../../../../core/models/invoice.model';


@Component({
  selector: 'app-invoice-list',

  standalone: true,

  imports: [],

  templateUrl:
    './invoice-list.component.html',

  styleUrl:
    './invoice-list.component.css'
})
export class InvoiceListComponent {

  @Input()
  invoices: InvoiceListItem[] = [];


  @Output()
  visualizar =
    new EventEmitter<number>();


  @Output()
  excluir =
    new EventEmitter<InvoiceListItem>();


  formatarMoeda(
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


  obterPeriodo(
    invoice: InvoiceListItem
  ): string {

    if (
      invoice.period_start
      &&
      invoice.period_end
    ) {

      return (
        `${invoice.period_start} ` +
        `a ${invoice.period_end}`
      );
    }


    return 'Período não informado';
  }

}