package br.com.api_psiki.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AnotacaoRequest(
  @NotBlank @Size(max = 255) String titulo,
  @NotBlank String texto
) {
}
