import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { tap } from 'rxjs';
import { API_URL } from './api';

export interface RespostaLogin {
  accessToken: string;
}

export interface Perfil {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
}

const CHAVE_TOKEN = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  entrar(usuario: string, senha: string) {
    return this.http
      .post<RespostaLogin>(`${API_URL}/auth/login`, { username: usuario, password: senha })
      .pipe(tap(r => localStorage.setItem(CHAVE_TOKEN, r.accessToken)));
  }

  perfil() {
    // Repare: o serviço não fala de token. Quem põe o header é o authInterceptor.
    return this.http.get<Perfil>(`${API_URL}/auth/me`);
  }

  token(): string | null {
    return localStorage.getItem(CHAVE_TOKEN);
  }

  sair(): void {
    localStorage.removeItem(CHAVE_TOKEN);
  }
}
