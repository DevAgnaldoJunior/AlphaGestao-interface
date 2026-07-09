
import {
  TransactionFilterOptions
} from '../../core/models/transaction.model';

import {
  TransactionsService
} from '../../core/services/transactions.service';

import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  DashboardResponse
} from '../../core/models/dashboard.model';

import {
  DashboardQueryFilters,
  DashboardService
} from '../../core/services/dashboard.service';

import {
  MetricCardComponent
} from '../../shared/components/metric-card/metric-card.component';

import {
  InsightCardComponent
} from '../../shared/components/insight-card/insight-card.component';

import {
  LoadingComponent
} from '../../shared/components/loading/loading.component';

import {
  EmptyStateComponent
} from '../../shared/components/empty-state/empty-state.component';

import {
  DashboardFiltersComponent
} from './components/dashboard-filters/dashboard-filters.component';

import {
  DistributionListComponent,
  DistributionListItem
} from './components/distribution-list/distribution-list.component';

import {
  MerchantRankingComponent
} from './components/merchant-ranking/merchant-ranking.component';

import {
  BehaviorSummaryComponent
} from './components/behavior-summary/behavior-summary.component';


@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [
    MetricCardComponent,
    InsightCardComponent,
    LoadingComponent,
    EmptyStateComponent,
    DashboardFiltersComponent,
    DistributionListComponent,
    MerchantRankingComponent,
    BehaviorSummaryComponent
  ],

  templateUrl: './dashboard.component.html',

  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  private readonly dashboardService = inject(
    DashboardService
  );

  private readonly transactionsService = inject(TransactionsService);
  opcoesFiltros: TransactionFilterOptions | null = null;

  dashboard: DashboardResponse | null = null;

  carregando = true;

  mensagemErro = '';


  ngOnInit(): void {

    this.carregarOpcoesDosFiltros();

    this.carregarDashboard();
  }


  carregarDashboard(
    filters?: DashboardQueryFilters
  ): void {

    this.carregando = true;

    this.mensagemErro = '';


    this.dashboardService
      .buscarDashboard(filters)
      .subscribe({

        next: (response) => {

          this.dashboard = response;

          this.carregando = false;
        },


        error: (error) => {

          console.error(
            'Erro ao carregar dashboard:',
            error
          );

          this.dashboard = null;

          this.mensagemErro =
            'Não foi possível carregar os dados financeiros.';

          this.carregando = false;
        }
      });
  }

  carregarOpcoesDosFiltros(): void {

    this.transactionsService
      .buscarOpcoesDosFiltros()
      .subscribe({

        next: (response) => {

          this.opcoesFiltros =
            response;
        },


        error: (error) => {

          console.error(
            'Erro ao carregar opções dos filtros:',
            error
          );
        }

      });
  }


  aplicarFiltros(
    filters: DashboardQueryFilters
  ): void {

    this.carregarDashboard(
      filters
    );
  }


  limparFiltros(): void {

    this.carregarDashboard();
  }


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


  get itensCategorias():
    DistributionListItem[] {

    if (!this.dashboard) {

      return [];
    }


    return this.dashboard
      .category_distribution
      .map(item => ({

        label: item.category,

        amount: item.total_amount,

        percentage: item.percentage,

        transactions:
          item.total_transactions

      }));
  }


  get itensCartoes():
    DistributionListItem[] {

    if (!this.dashboard) {

      return [];
    }


    return this.dashboard
      .card_distribution
      .map(item => ({

        label: `Final ${item.card}`,

        amount: item.total_amount,

        percentage: item.percentage,

        transactions:
          item.total_transactions

      }));
  }


  get possuiDados(): boolean {

    return (
      this.dashboard !== null
      &&
      this.dashboard.overview.total_purchases > 0
    );
  }

}