package br.com.api_psiki.dto.response;

import java.time.LocalDate;

public record CadastroResponse(
  Long id,
  String nomeCompleto,
  String email,
  String apelido,
  LocalDate dataNascimento
) {
}
