export interface AuthUser {

  id: number;

  name: string;

  email: string;

}


export interface LoginRequest {

  email: string;

  password: string;

}


export interface LoginResponse {

  access_token: string;

  token_type: string;

  user: AuthUser;

}


export interface RegisterRequest {

  name: string;

  email: string;

  password: string;

  password_confirmation: string;

  privacy_acceptance: boolean;

}


export interface RegisterResponse {

  id: number;

  name: string;

  email: string;

  message: string;

}