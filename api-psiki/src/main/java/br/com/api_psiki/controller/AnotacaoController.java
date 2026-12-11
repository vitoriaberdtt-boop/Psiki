package br.com.api_psiki.controller;

import br.com.api_psiki.dto.request.AnotacaoRequest;
import br.com.api_psiki.dto.response.AnotacaoResponse;
import br.com.api_psiki.service.AnotacaoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/anotacoes")
@RequiredArgsConstructor
public class AnotacaoController {

  private final AnotacaoService anotacaoService;

  @GetMapping
  public List<AnotacaoResponse> listar(@RequestParam(required = false) String filtro) {
    return anotacaoService.listar(filtro);
  }

  @GetMapping("/{id}")
  public AnotacaoResponse buscarPorId(@PathVariable Long id) {
    return anotacaoService.buscarPorId(id);
  }

  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public AnotacaoResponse cadastrar(@Valid @RequestBody AnotacaoRequest request) {
    return anotacaoService.cadastrar(request);
  }

  @PutMapping("/{id}")
  public AnotacaoResponse editar(@PathVariable Long id, @Valid @RequestBody AnotacaoRequest request) {
    return anotacaoService.editar(id, request);
  }

  @DeleteMapping("/{id}")
  @ResponseStatus(HttpStatus.NO_CONTENT)
  public void excluir(@PathVariable Long id) {
    anotacaoService.excluir(id);
  }
}
