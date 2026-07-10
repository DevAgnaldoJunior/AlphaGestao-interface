import {
  Routes
} from '@angular/router';

import {
  AuthLayoutComponent
} from './layout/auth-layout/auth-layout.component';

import {
  MainLayoutComponent
} from './layout/main-layout/main-layout.component';

import {
  LoginComponent
} from './pages/auth/login/login.component';

import {
  DashboardComponent
} from './pages/dashboard/dashboard.component';

import {
  TransactionsComponent
} from './pages/transactions/transactions.component';

import {
  InvoicesComponent
} from './pages/invoices/invoices.component';

import {
  authGuard
} from './core/guards/auth.guard';

import {
  guestGuard
} from './core/guards/guest.guard';

import {
  RegisterComponent
} from './pages/auth/register/register.component';


export const routes: Routes = [

  {
    path: '',

    redirectTo:
      'dashboard',

    pathMatch:
      'full'
  },


  {
    path: '',

    component:
      AuthLayoutComponent,

    children: [

      {
        path: 'login',

        component: LoginComponent,

        canActivate: [
          guestGuard
        ],

        title:
          'Login | Alpha Gestão'
      },


      {
        path: 'register',

        component: RegisterComponent,

        canActivate: [
          guestGuard
        ],

        title:
          'Cadastro | Alpha Gestão'
      }

    ]
  },


  {
    path: '',

    component:
      MainLayoutComponent,

    canActivate: [
      authGuard
    ],

    children: [

      {
        path:
          'dashboard',

        component:
          DashboardComponent,

        title:
          'Dashboard | Alpha Gestão'
      },


      {
        path:
          'transactions',

        component:
          TransactionsComponent,

        title:
          'Transações | Alpha Gestão'
      },


      {
        path:
          'invoices',

        component:
          InvoicesComponent,

        title:
          'Faturas | Alpha Gestão'
      }

    ]
  },


  {
    path: '**',

    redirectTo:
      'dashboard'
  }

];