import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { NotificacaoService } from '../../services/notificacao.service';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-paciente-form',
  imports: [Navbar, ReactiveFormsModule, RouterLink],
  templateUrl: './paciente-form.html'
})
export class PacienteForm implements OnInit {
  form: FormGroup;
  pacienteId: number | null = null;
  carregando = signal(false);

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private pacienteService: PacienteService,
    private notificacaoService: NotificacaoService
  ) {
    this.form = this.fb.group({
      nomeCompleto: ['', [Validators.required, Validators.maxLength(255)]],
      cpf: ['', [Validators.required, Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
      servico: ['', [Validators.required]],
      telefone: ['', [Validators.required, Validators.maxLength(50)]],
      dataNascimento: ['', [Validators.required]],
      observacoes: ['']
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.pacienteId = Number(idParam);
      this.carregarPaciente(this.pacienteId);
    }
  }

  private carregarPaciente(id: number): void {
    this.carregando.set(true);
    this.pacienteService.buscarPorId(id).subscribe({
      next: (paciente) => {
        this.form.patchValue(paciente);
        this.carregando.set(false);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Paciente não encontrado.'));
        this.router.navigate(['/pacientes']);
      }
    });
  }

  salvar(): void {
    if (this.form.invalid) {
      this.notificacaoService.erro('Preencha todos os campos obrigatórios corretamente.');
      return;
    }

    this.carregando.set(true);
    const requisicao = this.pacienteId
      ? this.pacienteService.editar(this.pacienteId, this.form.value)
      : this.pacienteService.cadastrar(this.form.value);

    requisicao.subscribe({
      next: (res) => {
        this.carregando.set(false);
        this.notificacaoService.sucesso(
          this.pacienteId ? 'Paciente atualizado com sucesso!' : 'Paciente cadastrado com sucesso!'
        );
        this.router.navigate(['/pacientes', res.id]);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao salvar paciente.'));
      }
    });
  }
}