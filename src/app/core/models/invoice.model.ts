import {
  Transaction
} from './transaction.model';


export interface InvoiceListItem {

  id: number;

  filename: string;

  total_amount: number;

  due_date: string | null;

  period_start: string | null;

  period_end: string | null;

  total_transactions: number;

}


export interface InvoiceMetadata {

  total_amount: number;

  due_date: string | null;

  period_start: string | null;

  period_end: string | null;

}


export interface InvoiceTransactionSummary {

  compra: number;

  estorno: number;

  pagamento: number;

  financiamento: number;

}


export interface InvoiceCategorySummary {

  category: string;

  total_transactions: number;

  total_amount: number;

}


export interface InvoiceDetail {

  id: number;

  filename: string;

  invoice: InvoiceMetadata;

  summary: InvoiceTransactionSummary;

  category_summary: InvoiceCategorySummary[];

  total_transactions: number;

  transactions: Transaction[];

}


export interface InvoiceImportResponse {

  id: number;

  filename: string;

  total_amount: number;

  due_date: string | null;

  total_transactions: number;

}

export interface InvoiceDeleteResponse {

  message: string;

  invoice_id: number;

  deleted_transactions: number;

}