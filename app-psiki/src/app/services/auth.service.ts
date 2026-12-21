import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { CadastroRequest, LoginRequest, LoginResponse } from '../models/auth.model';
import { API_URL } from '../config/api';

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly apiUrl = `${API_URL}/auth`;
  private readonly tokenKey = 'psiki_token';
  private readonly usuarioKey = 'psiki_usuario';

  cadastrar(dados: CadastroRequest): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/cadastro`, dados);
  }

  acordarServidor(): void {
  this.http.get(`${this.apiUrl}/health`).subscribe({
    error: () => {}
  });
}

  login(dados: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, dados).pipe(
      tap(res => {
        localStorage.setItem(this.tokenKey, res.token);
        const nomeExibicao = res.apelido?.trim() ? res.apelido : res.nomeCompleto;
        localStorage.setItem(this.usuarioKey, nomeExibicao);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.usuarioKey);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getNomeExibicao(): string {
    return localStorage.getItem(this.usuarioKey) || 'Psicólogo';
  }

  estaAutenticado(): boolean {
    return !!this.getToken();
  }
}