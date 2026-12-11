package br.com.api_psiki.dto.response;

import br.com.api_psiki.domain.Servico;
import java.time.LocalDate;

public record PacienteResponse(
  Long id,
  String nomeCompleto,
  String cpf,
  String email,
  Servico servico,
  String telefone,
  LocalDate dataNascimento,
  String observacoes
) {
}
