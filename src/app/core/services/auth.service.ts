import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable,
  tap
} from 'rxjs';

import {
  environment
} from '../../../environments/environment';

import {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse
} from '../models/auth.model';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http =
    inject(HttpClient);


  private readonly apiUrl =
    `${environment.apiUrl}/auth`;


  private readonly tokenKey =
    'alpha_access_token';


  private readonly userKey =
    'alpha_user';


  login(
    credentials: LoginRequest
  ): Observable<LoginResponse> {

    return this.http
      .post<LoginResponse>(
        `${this.apiUrl}/login`,
        credentials
      )
      .pipe(

        tap(response => {

          this.salvarSessao(
            response
          );

        })

      );
  }


  cadastrar(
    dados: RegisterRequest
  ): Observable<RegisterResponse> {

    return this.http.post<RegisterResponse>(
      `${this.apiUrl}/register`,
      dados
    );
  }


  consultarUsuarioAutenticado():
    Observable<AuthUser> {

    return this.http.get<AuthUser>(
      `${this.apiUrl}/me`
    );
  }


  salvarSessao(
    response: LoginResponse
  ): void {

    localStorage.setItem(
      this.tokenKey,
      response.access_token
    );


    localStorage.setItem(
      this.userKey,
      JSON.stringify(
        response.user
      )
    );
  }


  obterToken(): string | null {

    return localStorage.getItem(
      this.tokenKey
    );
  }


  obterUsuario(): AuthUser | null {

    const userJson =
      localStorage.getItem(
        this.userKey
      );


    if (!userJson) {

      return null;
    }


    try {

      return JSON.parse(
        userJson
      ) as AuthUser;

    } catch {

      this.logout();

      return null;
    }
  }


  estaAutenticado(): boolean {

    return Boolean(
      this.obterToken()
    );
  }


  logout(): void {

    localStorage.removeItem(
      this.tokenKey
    );


    localStorage.removeItem(
      this.userKey
    );
  }

}