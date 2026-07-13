import {
  Component,
  EventEmitter,
  Output,
  inject
} from '@angular/core';

import {
  Router
} from '@angular/router';

import {
  AuthUser
} from '../../core/models/auth.model';

import {
  AuthService
} from '../../core/services/auth.service';


@Component({
  selector: 'app-header',

  standalone: true,

  imports: [],

  templateUrl:
    './header.component.html',

  styleUrl:
    './header.component.css'
})
export class HeaderComponent {

  private readonly authService =
    inject(AuthService);


  private readonly router =
    inject(Router);


  @Output()
  alternarMenu =
    new EventEmitter<void>();


  usuario: AuthUser | null =
    this.authService.obterUsuario();


  abrirOuFecharMenu(): void {

    this.alternarMenu.emit();
  }


  sair(): void {

    this.authService.logout();


    this.router.navigate(
      ['/login']
    );
  }


  obterIniciais(): string {

    const nome =
      this.usuario?.name?.trim();


    if (!nome) {

      return 'AG';
    }


    const partes =
      nome.split(/\s+/);


    if (partes.length === 1) {

      return partes[0]
        .substring(0, 2)
        .toUpperCase();
    }


    return (
      partes[0][0]
      +
      partes[
        partes.length - 1
      ][0]
    )
      .toUpperCase();
  }

}