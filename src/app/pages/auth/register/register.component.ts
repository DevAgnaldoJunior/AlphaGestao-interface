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
  selector: 'app-register',

  standalone: true,

  imports: [
    FormsModule,
    RouterLink
  ],

  templateUrl:
    './register.component.html',

  styleUrl:
    './register.component.css'
})
export class RegisterComponent {

  private readonly authService =
    inject(AuthService);


  private readonly router =
    inject(Router);


  nome = '';

  email = '';

  senha = '';

  confirmacaoSenha = '';

  aceitePrivacidade = false;


  senhaVisivel = false;

  confirmacaoVisivel = false;


  carregando = false;

  mensagemErro = '';


  cadastrar(): void {

    this.mensagemErro = '';


    if (
      !this.nome.trim()
      ||
      !this.email.trim()
      ||
      !this.senha
      ||
      !this.confirmacaoSenha
    ) {

      this.mensagemErro =
        'Preencha todos os campos.';

      return;
    }


    if (
      this.senha.length < 8
    ) {

      this.mensagemErro =
        'A senha deve ter pelo menos 8 caracteres.';

      return;
    }


    if (
      this.senha
      !==
      this.confirmacaoSenha
    ) {

      this.mensagemErro =
        'As senhas não coincidem.';

      return;
    }


    if (!this.aceitePrivacidade) {

      this.mensagemErro =
        'É necessário aceitar os Termos de Uso e declarar ciência do Aviso de Privacidade.';

      return;
    }


    this.carregando = true;


    this.authService
      .cadastrar({

        name:
          this.nome.trim(),

        email:
          this.email.trim(),

        password:
          this.senha,

        password_confirmation:
          this.confirmacaoSenha,

        privacy_acceptance:
          this.aceitePrivacidade

      })
      .subscribe({

        next: () => {

          this.carregando =
            false;


          this.router.navigate(
            ['/login'],
            {
              queryParams: {
                cadastro:
                  'sucesso'
              }
            }
          );

        },


        error: error => {

          console.error(
            'Erro ao cadastrar usuário:',
            error
          );


          this.carregando =
            false;


          if (error.status === 409) {

            this.mensagemErro =
              'Já existe uma conta cadastrada com este e-mail.';

            return;
          }


          if (error.status === 400) {

            this.mensagemErro =
              'As senhas informadas não coincidem.';

            return;
          }


          this.mensagemErro =
            error.error?.detail
            ||
            'Não foi possível concluir o cadastro.';

        }

      });
  }


  alternarSenha(): void {

    this.senhaVisivel =
      !this.senhaVisivel;
  }


  alternarConfirmacao(): void {

    this.confirmacaoVisivel =
      !this.confirmacaoVisivel;
  }

}