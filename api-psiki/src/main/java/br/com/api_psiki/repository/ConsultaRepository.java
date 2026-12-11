package br.com.api_psiki.repository;

import br.com.api_psiki.domain.Consulta;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ConsultaRepository extends JpaRepository<Consulta, Long>{

  List<Consulta> findByPsicologoIdOrderByHorarioAsc(Long psicologoId);

  Optional<Consulta> findByIdAndPsicologoId(Long id, Long psicologoId);
}
