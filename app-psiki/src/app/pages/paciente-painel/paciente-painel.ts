import { Component, OnInit, signal, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { PacienteResponse } from '../../models/paciente.model';
import { NotificacaoService } from '../../services/notificacao.service';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-paciente-painel',
  imports: [Navbar, RouterLink],
  templateUrl: './paciente-painel.html'
})
export class PacientePainel implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private pacienteService = inject(PacienteService);
  private notificacaoService = inject(NotificacaoService);

  paciente = signal<PacienteResponse | null>(null);
  carregando = signal(false);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.carregando.set(true);

    this.pacienteService.buscarPorId(id).subscribe({
      next: (dados) => {
        this.paciente.set(dados);
        this.carregando.set(false);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Paciente não encontrado.'));
        this.router.navigate(['/pacientes']);
      }
    });
  }

  excluir(): void {
    const atual = this.paciente();
    if (!atual) return;

    this.carregando.set(true);
    this.pacienteService.excluir(atual.id).subscribe({
      next: () => {
        this.carregando.set(false);
        this.notificacaoService.sucesso('Paciente excluído com sucesso!');
        this.router.navigate(['/pacientes']);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao excluir paciente.'));
      }
    });
  }

  formatarData(data: string): string {
    if (!data) return '';
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }

  formatarServico(servico: string): string {
    return servico === 'CONVENIO' ? 'Convênio' : 'Particular';
  }
}