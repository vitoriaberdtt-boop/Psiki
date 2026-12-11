export type DiaSemana = 'SEGUNDA' | 'TERCA' | 'QUARTA' | 'QUINTA' | 'SEXTA' | 'SABADO';

export interface ConsultaRequest {
  pacienteId: number;
  diaSemana: DiaSemana;
  horario: string;
}

export interface ConsultaResponse {
  id: number;
  diaSemana: DiaSemana;
  horario: string;
  pacienteId: number;
  pacienteNome: string;
}