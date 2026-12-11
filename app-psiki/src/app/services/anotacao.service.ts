import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AnotacaoRequest, AnotacaoResponse } from '../models/anotacao.model';

@Service()
export class AnotacaoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/anotacoes';

  listar(filtro = ''): Observable<AnotacaoResponse[]> {
    let params = new HttpParams();
    if (filtro.trim()) {
      params = params.set('filtro', filtro.trim());
    }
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