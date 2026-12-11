export type Servico = 'PARTICULAR' | 'CONVENIO';

export interface PacienteRequest {
  nomeCompleto: string;
  cpf: string;
  email: string;
  servico: Servico;
  telefone: string;
  dataNascimento: string;
  observacoes?: string;
}

export interface PacienteResponse {
  id: number;
  nomeCompleto: string;
  cpf: string;
  email: string;
  servico: Servico;
  telefone: string;
  dataNascimento: string;
  observacoes: string | null;
}