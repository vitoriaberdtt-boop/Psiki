import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { CadastroRequest, LoginRequest, LoginResponse } from '../models/auth.model';

@Service()
export class AuthService {
  private readonly apiUrl = 'http://localhost:8080/auth';
  private readonly tokenKey = 'psiki_token';
  private readonly usuarioKey = 'psiki_usuario';

  constructor(private http: HttpClient, private router: Router) {}

  cadastrar(dados: CadastroRequest): Observable<unknown> {
    return this.http.post(`${this.apiUrl}/cadastro`, dados);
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