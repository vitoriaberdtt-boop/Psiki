package br.com.api_psiki.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record CadastroRequest(
  @NotBlank @Size(max = 255) String nomeCompleto,
  @NotBlank @Email @Size(max = 255) String email,
  @Size(max = 50) String apelido,
  @NotNull LocalDate dataNascimento,
  @NotBlank @Size(max = 128) String senha
) {
}
