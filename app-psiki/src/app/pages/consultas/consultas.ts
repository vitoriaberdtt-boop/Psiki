import { Component, OnInit, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { ConsultaResponse, DiaSemana } from '../../models/consulta.model';
import { ConsultaService } from '../../services/consulta.service';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-consultas',
  imports: [Navbar, RouterLink],
  templateUrl: './consultas.html'
})
export class Consultas implements OnInit {
private consultaService = inject(ConsultaService);
  private notificacaoService = inject(NotificacaoService);
  private router = inject(Router);

  consultas = signal<ConsultaResponse[]>([]);
  consultaSelecionadaId = signal<number | null>(null);
  carregando = signal(false);

  readonly dias: { chave: DiaSemana; rotulo: string }[] = [
    { chave: 'SEGUNDA', rotulo: 'SEGUNDA' },
    { chave: 'TERCA', rotulo: 'TERÇA' },
    { chave: 'QUARTA', rotulo: 'QUARTA' },
    { chave: 'QUINTA', rotulo: 'QUINTA' },
    { chave: 'SEXTA', rotulo: 'SEXTA' },
    { chave: 'SABADO', rotulo: 'SÁBADO' }
  ];

  ngOnInit(): void {
    this.carregarConsultas();
  }

  carregarConsultas(): void {
    this.carregando.set(true);
    this.consultaService.listar().subscribe({
      next: (lista) => {
        this.consultas.set(lista);
        this.carregando.set(false);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao carregar agenda.'));
      }
    });
  }

  consultasPorDia(dia: DiaSemana): ConsultaResponse[] {
    return this.consultas().filter(c => c.diaSemana === dia);
  }

  selecionar(id: number): void {
    this.consultaSelecionadaId.update(atual => (atual === id ? null : id));
  }

  editarSelecionada(): void {
    const id = this.consultaSelecionadaId();
    if (id) {
      this.router.navigate(['/consultas', id, 'editar']);
    }
  }

  excluirSelecionada(): void {
    const id = this.consultaSelecionadaId();
    if (!id) return;

    this.carregando.set(true);
    this.consultaService.excluir(id).subscribe({
      next: () => {
        this.consultaSelecionadaId.set(null);
        this.notificacaoService.sucesso('Consulta excluída com sucesso!');
        this.carregarConsultas();
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao excluir consulta.'));
      }
    });
  }

  formatarHorario(horario: string): string {
    return horario ? horario.slice(0, 5) : '';
  }
}