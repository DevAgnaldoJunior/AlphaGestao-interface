import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  InvoiceDetail
} from '../../../../core/models/invoice.model';

import {
  Transaction
} from '../../../../core/models/transaction.model';


@Component({
  selector: 'app-invoice-details',

  standalone: true,

  imports: [],

  templateUrl: './invoice-details.component.html',

  styleUrl: './invoice-details.component.css'
})
export class InvoiceDetailsComponent {

  @Input()
  open = false;


  @Input()
  invoice: InvoiceDetail | null = null;


  @Output()
  fechar = new EventEmitter<void>();


  @Output()
  visualizarTransacoes =
    new EventEmitter<number>();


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
    type: Transaction['type']
  ): string {

    const labels: Record<
      Transaction['type'],
      string
    > = {

      compra: 'Compra',

      estorno: 'Estorno',

      pagamento: 'Pagamento',

      financiamento: 'Financiamento'

    };


    return labels[type];
  }


  abrirTransacoesDaFatura(): void {

    if (!this.invoice) {

      return;
    }


    this.visualizarTransacoes.emit(
      this.invoice.id
    );
  }

}