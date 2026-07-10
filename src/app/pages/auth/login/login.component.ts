import {
  Component,
  inject
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  AuthService
} from '../../../core/services/auth.service';


@Component({
  selector: 'app-login',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl: './login.component.html',

  styleUrl: './login.component.css'
})
export class LoginComponent {

  private readonly authService =
    inject(AuthService);


  private readonly router =
    inject(Router);


  email = '';

  password = '';


  carregando = false;

  mensagemErro = '';


  senhaVisivel = false;


  entrar(): void {

    if (
      !this.email.trim()
      ||
      !this.password
    ) {

      this.mensagemErro =
        'Preencha o e-mail e a senha.';

      return;
    }


    this.carregando = true;

    this.mensagemErro = '';


    this.authService
      .login({

        email:
          this.email.trim(),

        password:
          this.password

      })
      .subscribe({

        next: () => {

          this.carregando =
            false;


          this.router.navigate(
            ['/dashboard']
          );

        },


        error: error => {

          console.error(
            'Erro ao realizar login:',
            error
          );


          this.carregando =
            false;


          if (
            error.status === 401
          ) {

            this.mensagemErro =
              'E-mail ou senha inválidos.';

            return;
          }


          this.mensagemErro =
            'Não foi possível entrar no sistema. Tente novamente.';

        }

      });
  }


  alternarVisibilidadeSenha(): void {

    this.senhaVisivel =
      !this.senhaVisivel;

  }

}