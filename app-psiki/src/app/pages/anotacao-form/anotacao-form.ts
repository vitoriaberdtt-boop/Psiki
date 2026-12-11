import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { AnotacaoService } from '../../services/anotacao.service';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-anotacao-form',
  imports: [Navbar, ReactiveFormsModule, RouterLink],
  templateUrl: './anotacao-form.html'
})
export class AnotacaoForm implements OnInit {
  form: FormGroup;
  anotacaoId: number | null = null;
  carregando = signal(false);

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private anotacaoService: AnotacaoService,
    private notificacaoService: NotificacaoService
  ) {
    this.form = this.fb.group({
      titulo: ['', [Validators.required, Validators.maxLength(255)]],
      texto: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.anotacaoId = Number(idParam);
      this.carregarAnotacao(this.anotacaoId);
    }
  }

  private carregarAnotacao(id: number): void {
    this.carregando.set(true);
    this.anotacaoService.buscarPorId(id).subscribe({
      next: (anotacao) => {
        this.form.patchValue(anotacao);
        this.carregando.set(false);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Anotação não encontrada.'));
        this.router.navigate(['/anotacoes']);
      }
    });
  }

  salvar(): void {
    if (this.form.invalid) {
      this.notificacaoService.erro('Preencha título e texto da anotação.');
      return;
    }

    this.carregando.set(true);
    const requisicao = this.anotacaoId
      ? this.anotacaoService.editar(this.anotacaoId, this.form.value)
      : this.anotacaoService.cadastrar(this.form.value);

    requisicao.subscribe({
      next: () => {
        this.carregando.set(false);
        this.notificacaoService.sucesso(
          this.anotacaoId ? 'Anotação atualizada com sucesso!' : 'Anotação criada com sucesso!'
        );
        this.router.navigate(['/anotacoes']);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao salvar anotação.'));
      }
    });
  }
}