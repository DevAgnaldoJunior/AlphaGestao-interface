import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient,
  HttpParams
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  environment
} from '../../../environments/environment';

import {
  ManualPurchaseRequest,
  Transaction,
  TransactionDeleteResponse,
  TransactionFilterResponse,
  TransactionFilters,
  TransactionUpdateRequest,
  TransactionFilterOptions,
} from '../models/transaction.model';


@Injectable({
  providedIn: 'root'
})
export class TransactionsService {

  private readonly http = inject(
    HttpClient
  );


  private readonly apiUrl =
    `${environment.apiUrl}/transactions`;


  buscarTransacoes(
    filters?: TransactionFilters
  ): Observable<TransactionFilterResponse> {

    let params = new HttpParams();


    if (filters?.invoiceId !== undefined) {

      params = params.set(
        'invoice_id',
        filters.invoiceId.toString()
      );
    }


    if (filters?.card) {

      params = params.set(
        'card',
        filters.card
      );
    }


    if (filters?.date) {

      params = params.set(
        'date',
        filters.date
      );
    }


    if (filters?.month) {

      params = params.set(
        'month',
        filters.month
      );
    }


    if (filters?.category) {

      params = params.set(
        'category',
        filters.category
      );
    }


    if (filters?.type) {

      params = params.set(
        'type',
        filters.type
      );
    }


    if (filters?.startDate) {

      params = params.set(
        'start_date',
        filters.startDate
      );
    }


    if (filters?.endDate) {

      params = params.set(
        'end_date',
        filters.endDate
      );
    }


    return this.http.get<TransactionFilterResponse>(
      `${this.apiUrl}/filter`,
      {
        params
      }
    );
  }


  cadastrarCompraManual(
    purchase: ManualPurchaseRequest
  ): Observable<Transaction> {

    return this.http.post<Transaction>(
      `${this.apiUrl}/manual`,
      purchase
    );
  }


  atualizarTransacao(
    transactionId: number,
    updateData: TransactionUpdateRequest
  ): Observable<Transaction> {

    return this.http.patch<Transaction>(
      `${this.apiUrl}/${transactionId}`,
      updateData
    );
  }


  excluirTransacao(
    transactionId: number
  ): Observable<TransactionDeleteResponse> {

    return this.http.delete<TransactionDeleteResponse>(
      `${this.apiUrl}/${transactionId}`
    );
  }

  buscarOpcoesDosFiltros():
  Observable<TransactionFilterOptions> {

  return this.http.get<TransactionFilterOptions>(
    `${this.apiUrl}/filter-options`
  );
}

}

