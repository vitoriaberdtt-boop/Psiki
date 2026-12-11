import { HttpClient } from '@angular/common/http';
import { Service } from '@angular/core';
import { Observable } from 'rxjs';
import { ConsultaRequest, ConsultaResponse } from '../models/consulta.model';

@Service()
export class ConsultaService {
  private readonly apiUrl = 'http://localhost:8080/consultas';

  constructor(private http: HttpClient) {}

  listar(): Observable<ConsultaResponse[]> {
    return this.http.get<ConsultaResponse[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<ConsultaResponse> {
    return this.http.get<ConsultaResponse>(`${this.apiUrl}/${id}`);
  }

  cadastrar(dados: ConsultaRequest): Observable<ConsultaResponse> {
    return this.http.post<ConsultaResponse>(this.apiUrl, dados);
  }

  editar(id: number, dados: ConsultaRequest): Observable<ConsultaResponse> {
    return this.http.put<ConsultaResponse>(`${this.apiUrl}/${id}`, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}