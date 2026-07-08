import {
  Component,
  EventEmitter,
  Output
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  DashboardQueryFilters
} from '../../../../core/services/dashboard.service';


@Component({
  selector: 'app-dashboard-filters',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './dashboard-filters.component.html',

  styleUrl: './dashboard-filters.component.css'
})
export class DashboardFiltersComponent {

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


  readonly cards = [
    '7724',
    '3825',
    '1788',
    '8360'
  ];


  readonly categories = [
    'Alimentação',
    'Combustível',
    'Compras',
    'Lazer',
    'Outros',
    'Serviços',
    'Transporte'
  ];


  aplicar(): void {

    const filters: DashboardQueryFilters = {};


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