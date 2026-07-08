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
  selector: 'app-transaction-table',

  standalone: true,

  imports: [],

  templateUrl: './transaction-table.component.html',

  styleUrl: './transaction-table.component.css'
})
export class TransactionTableComponent {

  @Input({
    required: true
  })
  transactions: Transaction[] = [];


  @Output()
  editar =
    new EventEmitter<Transaction>();


  @Output()
  excluir =
    new EventEmitter<Transaction>();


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


  obterRotuloTipo(
    type: string
  ): string {

    const labels: Record<string, string> = {
      compra: 'Compra',

      estorno: 'Estorno',

      pagamento: 'Pagamento',

      financiamento: 'Financiamento'
    };


    return labels[type] ?? type;
  }


  obterRotuloOrigem(
    origin: string
  ): string {

    if (
      origin === 'lancamento_avulso'
    ) {

      return 'Lançamento avulso';
    }


    return 'Fatura';
  }

}