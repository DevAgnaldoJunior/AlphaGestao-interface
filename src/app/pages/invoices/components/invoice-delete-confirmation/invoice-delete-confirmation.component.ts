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
  selector:
    'app-invoice-delete-confirmation',

  standalone: true,

  imports: [],

  templateUrl:
    'invoice-delete-confirmation.component.html',

  styleUrl:
    'invoice-delete-confirmation.component.css'
})
export class InvoiceDeleteConfirmationComponent {

  @Input()
  open = false;


  @Input()
  invoice: InvoiceListItem | null = null;


  @Input()
  deleting = false;


  @Output()
  cancelar =
    new EventEmitter<void>();


  @Output()
  confirmar =
    new EventEmitter<void>();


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

}