package br.com.api_psiki.dto.response;

public record LoginResponse (
  String token,
  String nomeCompleto,
  String apelido
){
}
