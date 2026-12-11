package br.com.api_psiki.controller;

import br.com.api_psiki.dto.request.CadastroRequest;
import br.com.api_psiki.dto.request.LoginRequest;
import br.com.api_psiki.dto.response.CadastroResponse;
import br.com.api_psiki.dto.response.LoginResponse;
import br.com.api_psiki.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

  private final AuthService authService;

  @PostMapping("/cadastro")
  @ResponseStatus(HttpStatus.CREATED)
  public CadastroResponse cadastrar(@Valid @RequestBody CadastroRequest request) {
    return authService.cadastrar(request);
  }

  @PostMapping("/login")
  public LoginResponse login(@Valid @RequestBody LoginRequest request) {
    return authService.login(request);
  }
}
