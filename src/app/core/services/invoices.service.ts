import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  environment
} from '../../../environments/environment';

import {
  InvoiceDeleteResponse,
  InvoiceDetail,
  InvoiceImportResponse,
  InvoiceListItem
} from '../models/invoice.model';


@Injectable({
  providedIn: 'root'
})
export class InvoicesService {

  private readonly http = inject(
    HttpClient
  );


  private readonly apiUrl =
    `${environment.apiUrl}/invoices`;


  listarFaturas():
    Observable<InvoiceListItem[]> {

    return this.http.get<InvoiceListItem[]>(
      this.apiUrl
    );
  }


  buscarDetalhes(
    invoiceId: number
  ): Observable<InvoiceDetail> {

    return this.http.get<InvoiceDetail>(
      `${this.apiUrl}/${invoiceId}`
    );
  }


  importarFatura(
    file: File
  ): Observable<InvoiceImportResponse> {

    const formData = new FormData();


    formData.append(
      'file',
      file
    );


    return this.http.post<InvoiceImportResponse>(
      `${this.apiUrl}/import`,
      formData
    );
  }


  excluirFatura(
    invoiceId: number
  ): Observable<InvoiceDeleteResponse> {

    return this.http.delete<InvoiceDeleteResponse>(
      `${this.apiUrl}/${invoiceId}`
    );
  }

}