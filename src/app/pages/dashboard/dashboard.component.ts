import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  DashboardResponse
} from '../../core/models/dashboard.model';

import {
  DashboardService
} from '../../core/services/dashboard.service';


@Component({
  selector: 'app-dashboard',

  imports: [
    CommonModule
  ],

  templateUrl: './dashboard.component.html',

  styleUrl: './dashboard.component.css'
})
export class Dashboard implements OnInit {

  private readonly dashboardService = inject(
    DashboardService
  );


  dashboard: DashboardResponse | null = null;

  carregando = true;

  mensagemErro = '';


  ngOnInit(): void {

    this.carregarDashboard();
  }


  carregarDashboard(): void {

    this.carregando = true;

    this.mensagemErro = '';


    this.dashboardService
      .buscarDashboard()
      .subscribe({

        next: (response) => {

          this.dashboard = response;

          this.carregando = false;

          console.log(
            'Dashboard recebido:',
            response
          );
        },


        error: (error) => {

          console.error(
            'Erro ao carregar dashboard:',
            error
          );

          this.mensagemErro =
            'Não foi possível carregar o dashboard.';

          this.carregando = false;
        }
      });
  }
}