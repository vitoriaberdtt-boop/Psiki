package br.com.api_psiki.repository;

import br.com.api_psiki.domain.Psicologo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PsicologoRepository extends JpaRepository<Psicologo, Long>{

  boolean existsByEmail(String email);

  Optional<Psicologo> findByEmail(String email);
}
