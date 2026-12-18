export type DiaSemana = 'SEGUNDA' | 'TERCA' | 'QUARTA' | 'QUINTA' | 'SEXTA' | 'SABADO';
export type ModalidadeConsulta = 'ONLINE' | 'PRESENCIAL';

export interface ConsultaRequest {
  pacienteId: number;
  diaSemana: DiaSemana;
  horario: string;
  modalidade: ModalidadeConsulta;
}

export interface ConsultaResponse {
  id: number;
  diaSemana: DiaSemana;
  horario: string;
  pacienteId: number;
  pacienteNome: string;
  modalidade: ModalidadeConsulta;
}