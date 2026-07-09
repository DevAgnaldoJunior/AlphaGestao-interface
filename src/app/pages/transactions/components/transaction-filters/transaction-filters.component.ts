import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  TransactionFilterOptions,
  TransactionFilters,
  TransactionType
} from '../../../../core/models/transaction.model';


@Component({
  selector: 'app-transaction-filters',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl:
    './transaction-filters.component.html',

  styleUrl:
    './transaction-filters.component.css'
})
export class TransactionFiltersComponent {

  @Input()
  options: TransactionFilterOptions | null = null;


  @Output()
  aplicarFiltros =
    new EventEmitter<TransactionFilters>();


  @Output()
  limparFiltros =
    new EventEmitter<void>();


  startDate = '';

  endDate = '';

  card = '';

  category = '';

  type: TransactionType | '' = '';


  readonly typeLabels:
    Record<TransactionType, string> = {

    compra: 'Compra',

    estorno: 'Estorno',

    pagamento: 'Pagamento',

    financiamento: 'Financiamento'

  };


  aplicar(): void {

    const filters:
      TransactionFilters = {};


    if (this.startDate) {

      filters.startDate =
        this.startDate;
    }


    if (this.endDate) {

      filters.endDate =
        this.endDate;
    }


    if (this.card) {

      filters.card =
        this.card;
    }


    if (this.category) {

      filters.category =
        this.category;
    }


    if (this.type) {

      filters.type =
        this.type;
    }


    this.aplicarFiltros.emit(
      filters
    );
  }


  limpar(): void {

    this.startDate = '';

    this.endDate = '';

    this.card = '';

    this.category = '';

    this.type = '';


    this.limparFiltros.emit();
  }

}