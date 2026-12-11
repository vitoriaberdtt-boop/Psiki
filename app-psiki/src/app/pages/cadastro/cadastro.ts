import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-cadastro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro.html'
})
export class Cadastro {
  form: FormGroup;
  carregando = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificacaoService: NotificacaoService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nomeCompleto: ['', [Validators.required, Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
      apelido: ['', [Validators.maxLength(50)]],
      dataNascimento: ['', [Validators.required]],
      senha: ['', [Validators.required, Validators.maxLength(128)]]
    });
  }

  cadastrar(): void {
    if (this.form.invalid) {
      this.notificacaoService.erro('Preencha todos os campos obrigatórios corretamente.');
      return;
    }

    this.carregando = true;
    this.authService.cadastrar(this.form.value).subscribe({
      next: () => {
        this.carregando = false;
        this.notificacaoService.sucesso('Conta criada com sucesso!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.carregando = false;
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao realizar cadastro.'));
      }
    });
  }
}