package br.com.api_psiki.controller;

import br.com.api_psiki.dto.request.ConsultaRequest;
import br.com.api_psiki.dto.response.ConsultaResponse;
import br.com.api_psiki.service.ConsultaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/consultas")
@RequiredArgsConstructor
public class ConsultaController {

  private final ConsultaService consultaService;

  @GetMapping
  public List<ConsultaResponse> listar() {
    return consultaService.listar();
  }

  @GetMapping("/{id}")
  public ConsultaResponse buscarPorId(@PathVariable Long id) {
    return consultaService.buscarPorId(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ConsultaResponse cadastrar(@Valid @RequestBody ConsultaRequest request) {
    return consultaService.cadastrar(request);
  }

  @PutMapping("/{id}")
  public ConsultaResponse editar(@PathVariable Long id, @Valid @RequestBody ConsultaRequest request) {
    return consultaService.editar(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void excluir(@PathVariable Long id) {
    consultaService.excluir(id);
  }
}
