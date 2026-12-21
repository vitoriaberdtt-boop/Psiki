import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AnotacaoRequest, AnotacaoResponse } from '../models/anotacao.model';
import { API_URL } from '../config/api';

@Service()
export class AnotacaoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${API_URL}/anotacoes`;

  listar(filtro = ''): Observable<AnotacaoResponse[]> {
    const params: Record<string, string> = filtro.trim() ? { filtro: filtro.trim() } : {};
    return this.http.get<AnotacaoResponse[]>(this.apiUrl, { params });
  }

  buscarPorId(id: number): Observable<AnotacaoResponse> {
    return this.http.get<AnotacaoResponse>(`${this.apiUrl}/${id}`);
  }

  cadastrar(dados: AnotacaoRequest): Observable<AnotacaoResponse> {
    return this.http.post<AnotacaoResponse>(this.apiUrl, dados);
  }

  editar(id: number, dados: AnotacaoRequest): Observable<AnotacaoResponse> {
    return this.http.put<AnotacaoResponse>(`${this.apiUrl}/${id}`, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}