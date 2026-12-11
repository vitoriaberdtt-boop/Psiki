package br.com.api_psiki.dto.response;

public record AnotacaoResponse(
  Long id,
  String titulo,
  String texto
) {
}
