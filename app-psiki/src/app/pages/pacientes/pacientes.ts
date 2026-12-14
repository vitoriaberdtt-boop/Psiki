import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BarraBusca } from '../../components/barra-busca/barra-busca';
import { Navbar } from '../../components/navbar/navbar';
import { PacienteResponse } from '../../models/paciente.model';
import { NotificacaoService } from '../../services/notificacao.service';
import { PacienteService } from '../../services/paciente.service';

@Component({
  selector: 'app-pacientes',
  imports: [Navbar, BarraBusca, RouterLink],
  templateUrl: './pacientes.html'
})
export class Pacientes implements OnInit {
  private pacienteService = inject(PacienteService);
  private notificacaoService = inject(NotificacaoService);

  pacientes = signal<PacienteResponse[]>([]);
  carregando = signal(false);

  ngOnInit(): void {
    this.buscar('');
  }

  buscar(filtro: string): void {
    this.carregando.set(true);
    this.pacienteService.listar(filtro).subscribe({
      next: (lista) => {
        this.pacientes.set(lista);
        this.carregando.set(false);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao carregar pacientes.'));
      }
    });
  }

  formatarData(data: string): string {
    if (!data) return '';
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }

  formatarServico(servico: string): string {
    return servico === 'CONVENIO' ? 'CONVÊNIO' : 'PARTICULAR';
  }
}