export type TransactionType =
  | 'compra'
  | 'estorno'
  | 'pagamento'
  | 'financiamento';


export type TransactionOrigin =
  | 'fatura'
  | 'lancamento_avulso';


export interface Transaction {

  id: number | null;

  invoice_id: number | null;

  date: string;

  transaction_date: string | null;

  card: string | null;

  description: string;

  amount: number;

  type: TransactionType;

  category: string;

  origin: TransactionOrigin;

  page: number;

}

export interface TransactionFilters {

  invoiceId?: number;

  card?: string;

  date?: string;

  month?: string;

  category?: string;

  type?: TransactionType;

  startDate?: string;

  endDate?: string;

}


export interface AppliedTransactionFilters {

  invoice_id: number | null;

  card: string | null;

  date: string | null;

  month: string | null;

  category: string | null;

  type: TransactionType | null;

  start_date: string | null;

  end_date: string | null;

}


export interface TransactionFilterResponse {

  filters: AppliedTransactionFilters;

  total_transactions: number;

  total_amount: number;

  transactions: Transaction[];

}


export interface ManualPurchaseRequest {

  invoice_id?: number | null;

  transaction_date: string;

  card: string;

  description: string;

  amount: number;

  category: string;

}


export interface TransactionUpdateRequest {

  transaction_date?: string;

  card?: string | null;

  description?: string;

  amount?: number;

  type?: TransactionType;

  category?: string;

}


export interface TransactionDeleteResponse {

  message: string;

  transaction_id: number;

}

export interface TransactionFilterOptions {

  cards: string[];

  categories: string[];

  types: TransactionType[];

  min_date: string | null;

  max_date: string | null;

}