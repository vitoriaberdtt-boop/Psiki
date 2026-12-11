package br.com.api_psiki.dto.request;

import br.com.api_psiki.domain.Servico;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record PacienteRequest(
  @NotBlank @Size(max = 255) String nomeCompleto,
  @NotBlank @Size(max = 255) String cpf,
  @NotBlank @Email @Size(max = 255) String email,
  @NotNull Servico servico,
  @NotBlank @Size(max = 50) String telefone,
  @NotNull LocalDate dataNascimento,
  String observacoes
) {
}
