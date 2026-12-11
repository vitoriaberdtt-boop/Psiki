import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html'
})
export class Login {
  form: FormGroup;
  carregando = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificacaoService: NotificacaoService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required]]
    });
  }

  entrar(): void {
    if (this.form.invalid) {
      this.notificacaoService.erro('Preencha e-mail e senha válidos.');
      return;
    }

    this.carregando = true;
    this.authService.login(this.form.value).subscribe({
      next: () => {
        this.carregando = false;
        this.notificacaoService.sucesso('Login realizado com sucesso!');
        this.router.navigate(['/pacientes']);
      },
      error: (err) => {
        this.carregando = false;
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'E-mail ou senha inválidos.'));
      }
    });
  }
}