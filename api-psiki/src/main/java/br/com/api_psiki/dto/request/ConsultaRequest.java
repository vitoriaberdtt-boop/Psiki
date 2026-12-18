package br.com.api_psiki.dto.request;

import br.com.api_psiki.domain.DiaSemana;
import br.com.api_psiki.domain.ModalidadeConsulta;
import jakarta.validation.constraints.NotNull;

import java.time.LocalTime;

public record ConsultaRequest(
  @NotNull Long pacienteId,
  @NotNull DiaSemana diaSemana,
  @NotNull LocalTime horario,
  @NotNull ModalidadeConsulta modalidade
) {
}
