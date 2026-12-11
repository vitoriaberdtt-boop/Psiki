import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PacienteRequest, PacienteResponse } from '../models/paciente.model';

@Service()
export class PacienteService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/pacientes';

  listar(filtro = ''): Observable<PacienteResponse[]> {
    let params = new HttpParams();
    if (filtro.trim()) {
      params = params.set('filtro', filtro.trim());
    }
    return this.http.get<PacienteResponse[]>(this.apiUrl, { params });
  }

  buscarPorId(id: number): Observable<PacienteResponse> {
    return this.http.get<PacienteResponse>(`${this.apiUrl}/${id}`);
  }

  cadastrar(dados: PacienteRequest): Observable<PacienteResponse> {
    return this.http.post<PacienteResponse>(this.apiUrl, dados);
  }

  editar(id: number, dados: PacienteRequest): Observable<PacienteResponse> {
    return this.http.put<PacienteResponse>(`${this.apiUrl}/${id}`, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}