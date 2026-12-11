package br.com.api_psiki.domain;

import jakarta.persistence.*;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Getter
@Setter
@EqualsAndHashCode(of = "id")
public class Paciente {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  private String nomeCompleto;

  private String cpf;

  private String email;

  @Enumerated(EnumType.STRING)
  private Servico servico;

  private String telefone;

  private LocalDate dataNascimento;

  private String observacoes;

  @ManyToOne
  @JoinColumn(name = "psicologo_id")
  private Psicologo psicologo;
}
