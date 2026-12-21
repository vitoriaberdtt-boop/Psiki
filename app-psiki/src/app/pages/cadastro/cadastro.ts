import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-cadastro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './cadastro.html'
})
export class Cadastro {
private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificacaoService = inject(NotificacaoService);
  private router = inject(Router);

  carregando = false;
  form = this.fb.group({
    nomeCompleto: ['', [Validators.required, Validators.maxLength(255)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    apelido: ['', [Validators.maxLength(50)]],
    dataNascimento: ['', [Validators.required]],
    senha: ['', [Validators.required, Validators.maxLength(128)]]
  });

  ngOnInit(): void {
    this.authService.acordarServidor();
  }
  
  cadastrar(): void {
    if (this.form.invalid) {
      this.notificacaoService.erro('Preencha todos os campos obrigatórios corretamente.');
      return;
    }

    this.carregando = true;
    this.authService.cadastrar(this.form.getRawValue() as any).subscribe({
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