import { Component, OnInit, signal, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { DiaSemana, ModalidadeConsulta } from '../../models/consulta.model';
import { PacienteResponse } from '../../models/paciente.model';
import { ConsultaService } from '../../services/consulta.service';
import { NotificacaoService } from '../../services/notificacao.service';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-consulta-form',
  imports: [Navbar, ReactiveFormsModule, RouterLink],
  templateUrl: './consulta-form.html'
})
export class ConsultaForm implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private consultaService = inject(ConsultaService);
  private pacienteService = inject(PacienteService);
  private notificacaoService = inject(NotificacaoService);

  consultaId: number | null = null;
  pacientes = signal<PacienteResponse[]>([]);
  carregando = signal(false);

  readonly dias: { chave: DiaSemana; rotulo: string }[] = [
    { chave: 'SEGUNDA', rotulo: 'Segunda-feira' },
    { chave: 'TERCA', rotulo: 'Terça-feira' },
    { chave: 'QUARTA', rotulo: 'Quarta-feira' },
    { chave: 'QUINTA', rotulo: 'Quinta-feira' },
    { chave: 'SEXTA', rotulo: 'Sexta-feira' },
    { chave: 'SABADO', rotulo: 'Sábado' }
  ];

  form = this.fb.group({
    pacienteId: ['', [Validators.required]],
    diaSemana: ['', [Validators.required]],
    horario: ['', [Validators.required]],
    modalidade: ['PRESENCIAL', [Validators.required]]
  });

  ngOnInit(): void {
    this.carregarPacientes();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.consultaId = Number(idParam);
      this.carregarConsulta(this.consultaId);
    }
  }

  private carregarPacientes(): void {
    this.pacienteService.listar().subscribe({
      next: (lista) => this.pacientes.set(lista),
      error: (err) => {
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao carregar pacientes.'));
      }
    });
  }

  private carregarConsulta(id: number): void {
    this.carregando.set(true);
    this.consultaService.buscarPorId(id).subscribe({
      next: (consulta) => {
        this.form.patchValue({
          pacienteId: String(consulta.pacienteId),
          diaSemana: consulta.diaSemana,
          horario: consulta.horario.slice(0, 5),
          modalidade: consulta.modalidade
        });
        this.carregando.set(false);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Consulta não encontrada.'));
        this.router.navigate(['/consultas']);
      }
    });
  }

  salvar(): void {
    if (this.form.invalid) {
      this.notificacaoService.erro('Preencha paciente, dia da semana, horário e modalidade.');
      return;
    }

    this.carregando.set(true);
    const payload = {
      pacienteId: Number(this.form.value.pacienteId),
      diaSemana: this.form.value.diaSemana as DiaSemana,
      horario: this.form.value.horario!,
      modalidade: this.form.value.modalidade as ModalidadeConsulta
    };

    const requisicao = this.consultaId
      ? this.consultaService.editar(this.consultaId, payload)
      : this.consultaService.cadastrar(payload);

    requisicao.subscribe({
      next: () => {
        this.carregando.set(false);
        this.notificacaoService.sucesso(
          this.consultaId ? 'Consulta atualizada com sucesso!' : 'Consulta agendada com sucesso!'
        );
        this.router.navigate(['/consultas']);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao salvar consulta.'));
      }
    });
  }
}