package br.com.api_psiki.domain;

import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalTime;

@Entity
@Getter
@Setter
@EqualsAndHashCode(of = "id")
public class Consulta {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Enumerated(EnumType.STRING)
  private DiaSemana diaSemana;

  private LocalTime horario;

  @Enumerated(EnumType.STRING)
  private ModalidadeConsulta modalidade;

  @ManyToOne
  @JoinColumn(name = "paciente_id")
  private Paciente paciente;

  @ManyToOne
  @JoinColumn(name = "psicologo_id")
  private Psicologo psicologo;
}
