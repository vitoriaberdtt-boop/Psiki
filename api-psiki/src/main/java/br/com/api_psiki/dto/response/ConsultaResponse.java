package br.com.api_psiki.dto.response;

import br.com.api_psiki.domain.DiaSemana;
import br.com.api_psiki.domain.ModalidadeConsulta;

import java.time.LocalTime;

public record ConsultaResponse(
  Long id,
  DiaSemana diaSemana,
  LocalTime horario,
  Long pacienteId,
  String pacienteNome,
  ModalidadeConsulta modalidade
) {
}
