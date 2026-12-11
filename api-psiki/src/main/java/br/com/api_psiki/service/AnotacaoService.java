package br.com.api_psiki.service;

import br.com.api_psiki.domain.Anotacao;
import br.com.api_psiki.domain.Psicologo;
import br.com.api_psiki.dto.request.AnotacaoRequest;
import br.com.api_psiki.dto.response.AnotacaoResponse;
import br.com.api_psiki.repository.AnotacaoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AnotacaoService {

  private final AnotacaoRepository anotacaoRepository;
  private final AuthService authService;

  public List<AnotacaoResponse> listar(String filtro) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    String termo = filtro == null ? "" : filtro.trim();

    return anotacaoRepository.findByPsicologoIdAndTituloContainingIgnoreCaseOrderByIdDesc(psicologo.getId(), termo)
      .stream()
      .map(this::toResponse)
      .toList();
  }

  public AnotacaoResponse buscarPorId(Long id) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Anotacao anotacao = buscarEntidade(id, psicologo.getId());
    return toResponse(anotacao);
  }

  @Transactional
  public AnotacaoResponse cadastrar(AnotacaoRequest request) {
    Psicologo psicologo = authService.getPsicologoAutenticado();

    Anotacao anotacao = new Anotacao();
    anotacao.setTitulo(request.titulo());
    anotacao.setTexto(request.texto());
    anotacao.setPsicologo(psicologo);

    anotacaoRepository.save(anotacao);
    return toResponse(anotacao);
  }

  @Transactional
  public AnotacaoResponse editar(Long id, AnotacaoRequest request) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Anotacao anotacao = buscarEntidade(id, psicologo.getId());

    anotacao.setTitulo(request.titulo());
    anotacao.setTexto(request.texto());

    anotacaoRepository.save(anotacao);
    return toResponse(anotacao);
  }

  @Transactional
  public void excluir(Long id) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Anotacao anotacao = buscarEntidade(id, psicologo.getId());
    anotacaoRepository.delete(anotacao);
  }

  private Anotacao buscarEntidade(Long id, Long psicologoId) {
    return anotacaoRepository.findByIdAndPsicologoId(id, psicologoId)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Anotação não encontrada."));
  }

  private AnotacaoResponse toResponse(Anotacao anotacao) {
    return new AnotacaoResponse(
      anotacao.getId(),
      anotacao.getTitulo(),
      anotacao.getTexto()
    );
  }
}
