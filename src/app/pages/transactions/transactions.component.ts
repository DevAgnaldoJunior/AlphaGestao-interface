import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  Transaction,
  TransactionFilterResponse,
  TransactionFilters,
  TransactionFilterOptions
} from '../../core/models/transaction.model';

import {
  TransactionsService
} from '../../core/services/transactions.service';

import {
  EmptyStateComponent
} from '../../shared/components/empty-state/empty-state.component';

import {
  LoadingComponent
} from '../../shared/components/loading/loading.component';

import {
  TransactionFiltersComponent
} from './components/transaction-filters/transaction-filters.component';

import {
  TransactionTableComponent
} from './components/transaction-table/transaction-table.component';

import {
  TransactionFormComponent,
  TransactionFormSubmitEvent
} from './components/transaction-form/transaction-form.component';

import {
  DeleteConfirmationComponent
} from './components/delete-confirmation/delete-confirmation.component';


@Component({
  selector: 'app-transactions',

  standalone: true,

  imports: [
    LoadingComponent,
    EmptyStateComponent,
    TransactionFiltersComponent,
    TransactionTableComponent,
    TransactionFormComponent,
    DeleteConfirmationComponent
  ],

  templateUrl:
    './transactions.component.html',

  styleUrl:
    './transactions.component.css'
})
export class TransactionsComponent
  implements OnInit {

  private readonly transactionsService =
    inject(TransactionsService);


  private readonly route =
    inject(ActivatedRoute);


  private readonly router =
    inject(Router);


  resposta:
    TransactionFilterResponse | null = null;

  opcoesFiltros:
    TransactionFilterOptions | null = null;

  carregando = true;

  salvando = false;


  mensagemErro = '';

  mensagemSucesso = '';


  filtrosAtuais:
    TransactionFilters = {};


  formularioAberto = false;

  transacaoEmEdicao:
    Transaction | null = null;


  confirmacaoExclusaoAberta = false;

  transacaoParaExcluir:
    Transaction | null = null;


  ngOnInit(): void {

    this.carregarOpcoesDosFiltros();

    this.route.queryParamMap.subscribe(
      params => {

        const invoiceIdParam =
          params.get('invoiceId');


        if (invoiceIdParam) {

          const invoiceId =
            Number(invoiceIdParam);


          if (!Number.isNaN(invoiceId)) {

            this.filtrosAtuais = {
              invoiceId
            };


            this.carregarTransacoes(
              this.filtrosAtuais
            );


            return;
          }
        }


        this.filtrosAtuais = {};

        this.carregarTransacoes();
      }
    );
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

  carregarTransacoes(
    filters?: TransactionFilters
  ): void {

    this.carregando = true;

    this.mensagemErro = '';


    this.transactionsService
      .buscarTransacoes(filters)
      .subscribe({

        next: (response) => {

          this.resposta =
            response;


          this.carregando =
            false;
        },


        error: (error) => {

          console.error(
            'Erro ao carregar transações:',
            error
          );


          this.mensagemErro =
            'Não foi possível carregar as transações.';


          this.carregando =
            false;
        }

      });
  }


  aplicarFiltros(
    filters: TransactionFilters
  ): void {

    this.filtrosAtuais = {
      ...filters
    };


    this.atualizarUrlDosFiltros();


    this.carregarTransacoes(
      this.filtrosAtuais
    );
  }

    

  limparFiltros(): void {

    this.filtrosAtuais = {};


    this.router.navigate(
      [],
      {
        relativeTo: this.route,

        queryParams: {}
      }
    );
  }


  atualizarUrlDosFiltros(): void {

    this.router.navigate(
      [],
      {
        relativeTo: this.route,

        queryParams: {
          invoiceId:
            this.filtrosAtuais.invoiceId
            ?? null,

          card:
            this.filtrosAtuais.card
            ?? null,

          category:
            this.filtrosAtuais.category
            ?? null,

          type:
            this.filtrosAtuais.type
            ?? null,

          startDate:
            this.filtrosAtuais.startDate
            ?? null,

          endDate:
            this.filtrosAtuais.endDate
            ?? null
        },

        queryParamsHandling: 'merge'
      }
    );
  }


  abrirCadastro(): void {

    this.transacaoEmEdicao =
      null;


    this.formularioAberto =
      true;


    this.mensagemSucesso =
      '';
  }


  abrirEdicao(
    transaction: Transaction
  ): void {

    this.transacaoEmEdicao =
      transaction;


    this.formularioAberto =
      true;


    this.mensagemSucesso =
      '';
  }


  fecharFormulario(): void {

    this.formularioAberto =
      false;


    this.transacaoEmEdicao =
      null;
  }


  salvarTransacao(
    event: TransactionFormSubmitEvent
  ): void {

    this.salvando = true;

    this.mensagemErro = '';

    this.mensagemSucesso = '';


    if (
      event.mode === 'create'
      &&
      event.createData
    ) {

      this.transactionsService
        .cadastrarCompraManual(
          event.createData
        )
        .subscribe({

          next: () => {

            this.salvando =
              false;


            this.fecharFormulario();


            this.mensagemSucesso =
              'Transação cadastrada com sucesso.';


            this.carregarTransacoes(
              this.filtrosAtuais
            );
          },


          error: (error) => {

            console.error(
              'Erro ao cadastrar transação:',
              error
            );


            this.salvando =
              false;


            this.mensagemErro =
              'Não foi possível cadastrar a transação.';
          }

        });


      return;
    }


    if (
      event.mode === 'edit'
      &&
      event.transactionId !== undefined
      &&
      event.updateData
    ) {

      this.transactionsService
        .atualizarTransacao(
          event.transactionId,
          event.updateData
        )
        .subscribe({

          next: () => {

            this.salvando =
              false;


            this.fecharFormulario();


            this.mensagemSucesso =
              'Transação atualizada com sucesso.';


            this.carregarTransacoes(
              this.filtrosAtuais
            );
          },


          error: (error) => {

            console.error(
              'Erro ao atualizar transação:',
              error
            );


            this.salvando =
              false;


            this.mensagemErro =
              'Não foi possível atualizar a transação.';
          }

        });
    }
  }


  solicitarExclusao(
    transaction: Transaction
  ): void {

    this.transacaoParaExcluir =
      transaction;


    this.confirmacaoExclusaoAberta =
      true;
  }


  cancelarExclusao(): void {

    this.confirmacaoExclusaoAberta =
      false;


    this.transacaoParaExcluir =
      null;
  }


  confirmarExclusao(): void {

    const transactionId =
      this.transacaoParaExcluir?.id;


    if (
      transactionId === null
      ||
      transactionId === undefined
    ) {

      return;
    }


    this.transactionsService
      .excluirTransacao(
        transactionId
      )
      .subscribe({

        next: () => {

          this.cancelarExclusao();


          this.mensagemSucesso =
            'Transação excluída com sucesso.';


          this.carregarTransacoes(
            this.filtrosAtuais
          );
        },


        error: (error) => {

          console.error(
            'Erro ao excluir transação:',
            error
          );


          this.mensagemErro =
            'Não foi possível excluir a transação.';


          this.cancelarExclusao();
        }

      });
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

}