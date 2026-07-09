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
  DashboardQueryFilters
} from '../../../../core/services/dashboard.service';

import {
  TransactionFilterOptions
} from '../../../../core/models/transaction.model';


@Component({
  selector: 'app-dashboard-filters',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl:
    './dashboard-filters.component.html',

  styleUrl:
    './dashboard-filters.component.css'
})
export class DashboardFiltersComponent {

  @Input()
  options: TransactionFilterOptions | null = null;


  @Output()
  aplicarFiltros =
    new EventEmitter<DashboardQueryFilters>();


  @Output()
  limparFiltros =
    new EventEmitter<void>();


  startDate = '';

  endDate = '';

  card = '';

  category = '';


  aplicar(): void {

    const filters:
      DashboardQueryFilters = {};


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


    this.aplicarFiltros.emit(
      filters
    );
  }


  limpar(): void {

    this.startDate = '';

    this.endDate = '';

    this.card = '';

    this.category = '';


    this.limparFiltros.emit();
  }

}