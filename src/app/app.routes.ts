import {
  Routes
} from '@angular/router';

import {
  MainLayoutComponent
} from './layout/main-layout/main-layout.component';

import {
  DashboardComponent
} from './pages/dashboard/dashboard.component';

import {
  TransactionsComponent
} from './pages/transactions/transactions.component';

import {
  InvoicesComponent
} from './pages/invoices/invoices.component';


export const routes: Routes = [

  /*
   * Futuramente:
   *
   * {
   *   path: 'login',
   *   component: AuthLayoutComponent,
   *   children: [
   *     {
   *       path: '',
   *       component: LoginComponent
   *     }
   *   ]
   * }
   *
   */


  {
    path: '',

    component: MainLayoutComponent,

    children: [
      {
        path: '',

        redirectTo: 'dashboard',

        pathMatch: 'full'
      },

      {
        path: 'dashboard',

        component: DashboardComponent,

        title: 'Dashboard | Alpha Gestão'
      },

      {
        path: 'transactions',

        component: TransactionsComponent,

        title: 'Transações | Alpha Gestão'
      },

      {
        path: 'invoices',

        component: InvoicesComponent,

        title: 'Faturas | Alpha Gestão'
      }
    ]
  },


  {
    path: '**',

    redirectTo: 'dashboard'
  }
];