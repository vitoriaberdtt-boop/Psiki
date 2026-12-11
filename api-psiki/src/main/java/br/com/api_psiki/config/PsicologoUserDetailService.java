package br.com.api_psiki.config;

import br.com.api_psiki.repository.PsicologoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class PsicologoUserDetailService implements UserDetailsService{

  private final PsicologoRepository psicologoRepository;

  @Override
  public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
    return psicologoRepository.findByEmail(email)
      .map(psicologo -> new User(
        psicologo.getEmail(),
        psicologo.getSenha(),
        Collections.emptyList()
      ))
      .orElseThrow(() -> new UsernameNotFoundException("Psicólogo não encontrado."));
  }
}
