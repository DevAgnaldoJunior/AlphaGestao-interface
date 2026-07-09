import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  Router
} from '@angular/router';

import {
  InvoiceDetail,
  InvoiceListItem
} from '../../core/models/invoice.model';

import {
  InvoicesService
} from '../../core/services/invoices.service';

import {
  EmptyStateComponent
} from '../../shared/components/empty-state/empty-state.component';

import {
  LoadingComponent
} from '../../shared/components/loading/loading.component';

import {
  InvoiceUploadComponent
} from './components/invoice-upload/invoice-upload.component';

import {
  InvoiceListComponent
} from './components/invoice-list/invoice-list.component';

import {
  InvoiceDetailsComponent
} from './components/invoice-details/invoice-details.component';

import {
  InvoiceDeleteConfirmationComponent
} from './components/invoice-delete-confirmation/invoice-delete-confirmation.component';


@Component({
  selector: 'app-invoices',

  standalone: true,

  imports: [
    LoadingComponent,
    EmptyStateComponent,
    InvoiceUploadComponent,
    InvoiceListComponent,
    InvoiceDetailsComponent,
    InvoiceDeleteConfirmationComponent
  ],

  templateUrl:
    './invoices.component.html',

  styleUrl:
    './invoices.component.css'
})
export class InvoicesComponent
  implements OnInit {

  private readonly invoicesService =
    inject(InvoicesService);


  private readonly router =
    inject(Router);


  invoices: InvoiceListItem[] = [];


  carregando = true;

  importando = false;

  carregandoDetalhes = false;

  excluindo = false;


  mensagemErro = '';

  mensagemSucesso = '';


  detalhesAbertos = false;

  faturaSelecionada:
    InvoiceDetail | null = null;


  confirmacaoExclusaoAberta =
    false;


  faturaParaExcluir:
    InvoiceListItem | null = null;


  ngOnInit(): void {

    this.carregarFaturas();
  }


  carregarFaturas(): void {

    this.carregando = true;

    this.mensagemErro = '';


    this.invoicesService
      .listarFaturas()
      .subscribe({

        next: (response) => {

          this.invoices =
            response;

          this.carregando =
            false;
        },


        error: (error) => {

          console.error(
            'Erro ao carregar faturas:',
            error
          );


          this.mensagemErro =
            'Não foi possível carregar as faturas.';


          this.carregando =
            false;
        }

      });
  }


  importarFatura(
    file: File
  ): void {

    this.importando = true;

    this.mensagemErro = '';

    this.mensagemSucesso = '';


    this.invoicesService
      .importarFatura(file)
      .subscribe({

        next: (response) => {

          this.importando = false;


          this.mensagemSucesso =
            `Fatura "${response.filename}" ` +
            `importada com sucesso.`;


          this.carregarFaturas();
        },


        error: (error) => {

          console.error(
            'Erro ao importar fatura:',
            error
          );


          this.importando = false;


          this.mensagemErro =
            'Não foi possível importar a fatura.';
        }

      });
  }


  abrirDetalhes(
    invoiceId: number
  ): void {

    this.carregandoDetalhes =
      true;


    this.mensagemErro = '';


    this.invoicesService
      .buscarDetalhes(invoiceId)
      .subscribe({

        next: (response) => {

          this.faturaSelecionada =
            response;


          this.detalhesAbertos =
            true;


          this.carregandoDetalhes =
            false;
        },


        error: (error) => {

          console.error(
            'Erro ao carregar detalhes:',
            error
          );


          this.mensagemErro =
            'Não foi possível carregar os detalhes da fatura.';


          this.carregandoDetalhes =
            false;
        }

      });
  }


  fecharDetalhes(): void {

    this.detalhesAbertos =
      false;


    this.faturaSelecionada =
      null;
  }


  visualizarTransacoesDaFatura(
    invoiceId: number
  ): void {

    this.router.navigate(
      ['/transactions'],
      {
        queryParams: {
          invoiceId
        }
      }
    );
  }


  solicitarExclusao(
    invoice: InvoiceListItem
  ): void {

    this.faturaParaExcluir =
      invoice;


    this.confirmacaoExclusaoAberta =
      true;


    this.mensagemErro = '';

    this.mensagemSucesso = '';
  }


  cancelarExclusao(): void {

    if (this.excluindo) {

      return;
    }


    this.confirmacaoExclusaoAberta =
      false;


    this.faturaParaExcluir =
      null;
  }


  confirmarExclusao(): void {

    const invoiceId =
      this.faturaParaExcluir?.id;


    if (
      invoiceId === undefined
      ||
      invoiceId === null
    ) {

      return;
    }


    this.excluindo = true;

    this.mensagemErro = '';

    this.mensagemSucesso = '';


    this.invoicesService
      .excluirFatura(invoiceId)
      .subscribe({

        next: (response) => {

          this.excluindo = false;


          this.confirmacaoExclusaoAberta =
            false;


          this.faturaParaExcluir =
            null;


          this.mensagemSucesso =
            `Fatura excluída com sucesso. ` +
            `${response.deleted_transactions} ` +
            `transações vinculadas foram removidas.`;


          this.carregarFaturas();
        },


        error: (error) => {

          console.error(
            'Erro ao excluir fatura:',
            error
          );


          this.excluindo = false;


          this.mensagemErro =
            'Não foi possível excluir a fatura.';
        }

      });
  }

}