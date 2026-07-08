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
  DashboardResponse
} from '../models/dashboard.model';


export interface DashboardQueryFilters {
  invoiceId?: number;
  card?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
}


@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private readonly http = inject(
    HttpClient
  );


  private readonly apiUrl =
    `${environment.apiUrl}/dashboard`;


  buscarDashboard(
    filters?: DashboardQueryFilters
  ): Observable<DashboardResponse> {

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


    if (filters?.category) {

      params = params.set(
        'category',
        filters.category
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


    return this.http.get<DashboardResponse>(
      this.apiUrl,
      {
        params
      }
    );
  }
}