export interface CadastroRequest {
  nomeCompleto: string;
  email: string;
  apelido?: string;
  dataNascimento: string;
  senha: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
  nomeCompleto: string;
  apelido: string | null;
}