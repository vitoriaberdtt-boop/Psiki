package br.com.api_psiki.service;

import br.com.api_psiki.domain.Paciente;
import br.com.api_psiki.domain.Psicologo;
import br.com.api_psiki.dto.request.PacienteRequest;
import br.com.api_psiki.dto.response.PacienteResponse;
import br.com.api_psiki.repository.PacienteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PacienteService {

  private final PacienteRepository pacienteRepository;
  private final AuthService authService;

  public List<PacienteResponse> listar(String filtro) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    String termo = filtro == null ? "" : filtro.trim();

    return pacienteRepository.pesquisar(psicologo.getId(), termo)
      .stream()
      .map(this::toResponse)
      .toList();
  }

  public PacienteResponse buscarPorId(Long id) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Paciente paciente = buscarEntidade(id, psicologo.getId());
    return toResponse(paciente);
  }

  @Transactional
  public PacienteResponse cadastrar(PacienteRequest request) {
    Psicologo psicologo = authService.getPsicologoAutenticado();

    Paciente paciente = new Paciente();
    preencherDados(paciente, request);
    paciente.setPsicologo(psicologo);

    pacienteRepository.save(paciente);
    return toResponse(paciente);
  }

  @Transactional
  public PacienteResponse editar(Long id, PacienteRequest request) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Paciente paciente = buscarEntidade(id, psicologo.getId());

    preencherDados(paciente, request);
    pacienteRepository.save(paciente);

    return toResponse(paciente);
  }

  @Transactional
  public void excluir(Long id) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Paciente paciente = buscarEntidade(id, psicologo.getId());
    pacienteRepository.delete(paciente);
  }

  public Paciente buscarEntidade(Long id, Long psicologoId) {
    return pacienteRepository.findByIdAndPsicologoId(id, psicologoId)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Paciente não encontrado."));
  }

  private void preencherDados(Paciente paciente, PacienteRequest request) {
    paciente.setNomeCompleto(request.nomeCompleto());
    paciente.setCpf(request.cpf());
    paciente.setEmail(request.email());
    paciente.setServico(request.servico());
    paciente.setTelefone(request.telefone());
    paciente.setDataNascimento(request.dataNascimento());
    paciente.setObservacoes(request.observacoes());
  }

  private PacienteResponse toResponse(Paciente paciente) {
    return new PacienteResponse(
      paciente.getId(),
      paciente.getNomeCompleto(),
      paciente.getCpf(),
      paciente.getEmail(),
      paciente.getServico(),
      paciente.getTelefone(),
      paciente.getDataNascimento(),
      paciente.getObservacoes()
    );
  }
}
