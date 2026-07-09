import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  ManualPurchaseRequest,
  Transaction,
  TransactionType,
  TransactionUpdateRequest
} from '../../../../core/models/transaction.model';


export interface TransactionFormSubmitEvent {

  mode: 'create' | 'edit';

  transactionId?: number;

  createData?: ManualPurchaseRequest;

  updateData?: TransactionUpdateRequest;

}


@Component({
  selector: 'app-transaction-form',

  standalone: true,

  imports: [
    FormsModule
  ],

  templateUrl: './transaction-form.component.html',

  styleUrl: './transaction-form.component.css'
})
export class TransactionFormComponent
  implements OnChanges {

  @Input()
  open = false;


  @Input()
  transaction: Transaction | null = null;


  @Output()
  fechar =
    new EventEmitter<void>();


  @Output()
  salvar =
    new EventEmitter<TransactionFormSubmitEvent>();


  invoiceId: number | null = null;

  transactionDate = '';

  card = '';

  description = '';

  amount: number | null = null;

  category = '';

  type: TransactionType = 'compra';


  readonly categories = [
    'Alimentação',
    'Combustível',
    'Compras',
    'Lazer',
    'Outros',
    'Saúde',
    'Serviços',
    'Transporte'
  ];


  readonly transactionTypes: {
    value: TransactionType;
    label: string;
  }[] = [
    {
      value: 'compra',
      label: 'Compra'
    },

    {
      value: 'estorno',
      label: 'Estorno'
    },

    {
      value: 'pagamento',
      label: 'Pagamento'
    },

    {
      value: 'financiamento',
      label: 'Financiamento'
    }
  ];


  get modoEdicao(): boolean {

    return this.transaction !== null;
  }


  ngOnChanges(
    changes: SimpleChanges
  ): void {

    if (
      changes['transaction']
      ||
      changes['open']
    ) {

      this.preencherFormulario();
    }
  }


  preencherFormulario(): void {

  if (!this.transaction) {

    this.limparFormulario();

    return;
  }


  this.invoiceId =
    this.transaction.invoice_id;


  this.transactionDate =
    this.transaction.transaction_date ?? '';


  this.card =
    this.transaction.card ?? '';


  this.description =
    this.transaction.description;


  this.amount =
    this.transaction.amount;


  this.category =
    this.transaction.category;


  this.type =
    this.transaction.type;

}


  limparFormulario(): void {

    this.invoiceId = null;

    this.transactionDate = '';

    this.card = '';

    this.description = '';

    this.amount = null;

    this.category = '';

    this.type = 'compra';
  }


  validarFormulario(): boolean {

    if (!this.transactionDate) {

      return false;
    }


    if (this.card.length !== 4) {

      return false;
    }


    if (!this.description.trim()) {

      return false;
    }


    if (
      this.amount === null
      ||
      this.amount <= 0
    ) {

      return false;
    }


    if (!this.category) {

      return false;
    }


    return true;
  }


  confirmar(): void {

    if (!this.validarFormulario()) {

      return;
    }


    if (
      this.modoEdicao
      &&
      this.transaction?.id !== null
      &&
      this.transaction?.id !== undefined
    ) {

      const updateData:
        TransactionUpdateRequest = {

          transaction_date:
            this.transactionDate,

          card:
            this.card,

          description:
            this.description.trim(),

          amount:
            this.amount ?? 0,

          category:
            this.category,

          type:
            this.type

        };


      if (this.transactionDate) {

        updateData.transaction_date =
          this.transactionDate;
      }


      this.salvar.emit({
        mode: 'edit',

        transactionId:
          this.transaction.id,

        updateData
      });


      return;
    }


    const createData:
      ManualPurchaseRequest = {

      invoice_id:
        this.invoiceId,

      transaction_date:
        this.transactionDate,

      card:
        this.card,

      description:
        this.description.trim(),

      amount:
        this.amount ?? 0,

      category:
        this.category
    };


    this.salvar.emit({
      mode: 'create',

      createData
    });
  }


  fecharModal(): void {

    this.fechar.emit();
  }

}