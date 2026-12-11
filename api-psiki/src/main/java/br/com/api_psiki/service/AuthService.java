package br.com.api_psiki.service;

import br.com.api_psiki.domain.Psicologo;
import br.com.api_psiki.dto.request.CadastroRequest;
import br.com.api_psiki.dto.request.LoginRequest;
import br.com.api_psiki.dto.response.CadastroResponse;
import br.com.api_psiki.dto.response.LoginResponse;
import br.com.api_psiki.repository.PsicologoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class AuthService {

  private final PsicologoRepository psicologoRepository;
  private final PasswordEncoder passwordEncoder;
  private final AuthenticationManager authenticationManager;
  private final JwtEncoder jwtEncoder;

  @Transactional
  public CadastroResponse cadastrar(CadastroRequest request) {
    if (psicologoRepository.existsByEmail(request.email())) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "E-mail já cadastrado.");
    }

    Psicologo psicologo = new Psicologo();
    psicologo.setNomeCompleto(request.nomeCompleto());
    psicologo.setEmail(request.email());
    psicologo.setApelido(request.apelido());
    psicologo.setDataNascimento(request.dataNascimento());
    psicologo.setSenha(passwordEncoder.encode(request.senha()));

    psicologoRepository.save(psicologo);

    return new CadastroResponse(
      psicologo.getId(),
      psicologo.getNomeCompleto(),
      psicologo.getEmail(),
      psicologo.getApelido(),
      psicologo.getDataNascimento()
    );
  }

  public LoginResponse login(LoginRequest request) {
    authenticationManager.authenticate(
      new UsernamePasswordAuthenticationToken(request.email(), request.senha())
    );

    Psicologo psicologo = psicologoRepository.findByEmail(request.email())
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "E-mail ou senha inválidos."));

    String token = gerarToken(psicologo);

    return new LoginResponse(
      token,
      psicologo.getNomeCompleto(),
      psicologo.getApelido()
    );
  }

  public Psicologo getPsicologoAutenticado() {
    String email = SecurityContextHolder.getContext().getAuthentication().getName();
    return psicologoRepository.findByEmail(email)
      .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Usuário não autenticado."));
  }

  private String gerarToken(Psicologo psicologo) {
    Instant agora = Instant.now();

    JwtClaimsSet claims = JwtClaimsSet.builder()
      .issuer("api-psiki")
      .issuedAt(agora)
      .expiresAt(agora.plus(8, ChronoUnit.HOURS))
      .subject(psicologo.getEmail())
      .claim("id", psicologo.getId())
      .build();

    JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();

    return jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
  }
}
