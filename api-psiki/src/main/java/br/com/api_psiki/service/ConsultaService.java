package br.com.api_psiki.service;

import br.com.api_psiki.domain.Consulta;
import br.com.api_psiki.domain.Paciente;
import br.com.api_psiki.domain.Psicologo;
import br.com.api_psiki.dto.request.ConsultaRequest;
import br.com.api_psiki.dto.response.ConsultaResponse;
import br.com.api_psiki.repository.ConsultaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ConsultaService {
  private final ConsultaRepository consultaRepository;
  private final PacienteService pacienteService;
  private final AuthService authService;

  public List<ConsultaResponse> listar() {
    Psicologo psicologo = authService.getPsicologoAutenticado();

    return consultaRepository.findByPsicologoIdOrderByHorarioAsc(psicologo.getId())
      .stream()
      .map(this::toResponse)
      .toList();
  }

  public ConsultaResponse buscarPorId(Long id) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Consulta consulta = buscarEntidade(id, psicologo.getId());
    return toResponse(consulta);
  }

  @Transactional
  public ConsultaResponse cadastrar(ConsultaRequest request) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Paciente paciente = pacienteService.buscarEntidade(request.pacienteId(), psicologo.getId());

    Consulta consulta = new Consulta();
    consulta.setDiaSemana(request.diaSemana());
    consulta.setHorario(request.horario());
    consulta.setModalidade(request.modalidade());
    consulta.setPaciente(paciente);
    consulta.setPsicologo(psicologo);

    consultaRepository.save(consulta);
    return toResponse(consulta);
  }

  @Transactional
  public ConsultaResponse editar(Long id, ConsultaRequest request) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Consulta consulta = buscarEntidade(id, psicologo.getId());
    Paciente paciente = pacienteService.buscarEntidade(request.pacienteId(), psicologo.getId());

    consulta.setDiaSemana(request.diaSemana());
    consulta.setHorario(request.horario());
    consulta.setModalidade(request.modalidade());
    consulta.setPaciente(paciente);

    consultaRepository.save(consulta);
    return toResponse(consulta);
  }

  @Transactional
  public void excluir(Long id) {
    Psicologo psicologo = authService.getPsicologoAutenticado();
    Consulta consulta = buscarEntidade(id, psicologo.getId());
    consultaRepository.delete(consulta);
  }

  private Consulta buscarEntidade(Long id, Long psicologoId) {
    return consultaRepository.findByIdAndPsicologoId(id, psicologoId)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Consulta não encontrada."));
  }

  private ConsultaResponse toResponse(Consulta consulta) {
    return new ConsultaResponse(
      consulta.getId(),
      consulta.getDiaSemana(),
      consulta.getHorario(),
      consulta.getPaciente().getId(),
      consulta.getPaciente().getNomeCompleto(),
      consulta.getModalidade()
    );
  }
}
