package br.com.api_psiki.controller;

import br.com.api_psiki.dto.request.PacienteRequest;
import br.com.api_psiki.dto.response.PacienteResponse;
import br.com.api_psiki.service.PacienteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pacientes")
@RequiredArgsConstructor
public class PacienteController {

  private final PacienteService pacienteService;

  @GetMapping
  public List<PacienteResponse> listar(@RequestParam(required = false) String filtro) {
    return pacienteService.listar(filtro);
  }

  @GetMapping("/{id}")
  public PacienteResponse buscarPorId(@PathVariable Long id) {
    return pacienteService.buscarPorId(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public PacienteResponse cadastrar(@Valid @RequestBody PacienteRequest request) {
    return pacienteService.cadastrar(request);
  }

  @PutMapping("/{id}")
  public PacienteResponse editar(@PathVariable Long id, @Valid @RequestBody PacienteRequest request) {
    return pacienteService.editar(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void excluir(@PathVariable Long id) {
    pacienteService.excluir(id);
  }
}
