package br.com.api_psiki.repository;

import br.com.api_psiki.domain.Anotacao;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AnotacaoRepository extends JpaRepository<Anotacao, Long>{
  List<Anotacao> findByPsicologoIdAndTituloContainingIgnoreCaseOrderByIdDesc(Long psicologoId, String titulo);

  Optional<Anotacao> findByIdAndPsicologoId(Long id, Long psicologoId);
}
