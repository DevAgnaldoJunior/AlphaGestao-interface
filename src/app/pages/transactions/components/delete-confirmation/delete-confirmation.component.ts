import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  Transaction
} from '../../../../core/models/transaction.model';


@Component({
  selector: 'app-delete-confirmation',

  standalone: true,

  imports: [],

  templateUrl: './delete-confirmation.component.html',

  styleUrl: './delete-confirmation.component.css'
})
export class DeleteConfirmationComponent {

  @Input()
  open = false;


  @Input()
  transaction: Transaction | null = null;


  @Output()
  cancelar = new EventEmitter<void>();


  @Output()
  confirmar = new EventEmitter<void>();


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