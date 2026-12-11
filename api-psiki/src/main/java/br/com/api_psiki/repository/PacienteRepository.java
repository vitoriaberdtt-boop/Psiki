package br.com.api_psiki.repository;

import br.com.api_psiki.domain.Paciente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface PacienteRepository extends JpaRepository<Paciente, Long>{

  @Query("""
        SELECT p FROM Paciente p
        WHERE p.psicologo.id = :psicologoId
        AND (LOWER(p.nomeCompleto) LIKE LOWER(CONCAT('%', :filtro, '%'))
             OR LOWER(p.email) LIKE LOWER(CONCAT('%', :filtro, '%')))
        ORDER BY p.nomeCompleto ASC
    """)
  List<Paciente> pesquisar(@Param("psicologoId") Long psicologoId, @Param("filtro") String filtro);

  Optional<Paciente> findByIdAndPsicologoId(Long id, Long psicologoId);
}
