import { Component, OnInit, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BarraBusca } from '../../components/barra-busca/barra-busca';
import { Navbar } from '../../components/navbar/navbar';
import { PostitCard } from '../../components/postit-card/postit-card';
import { AnotacaoResponse } from '../../models/anotacao.model';
import { AnotacaoService } from '../../services/anotacao.service';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-anotacoes',
  imports: [Navbar, BarraBusca, PostitCard, RouterLink],
  templateUrl: './anotacoes.html'
})
export class Anotacoes implements OnInit {
  private anotacaoService = inject(AnotacaoService);
  private notificacaoService = inject(NotificacaoService);
  private router = inject(Router);

  anotacoes = signal<AnotacaoResponse[]>([]);
  carregando = signal(false);
  private ultimoFiltro = '';

  ngOnInit(): void {
    this.buscar('');
  }

  buscar(filtro: string): void {
    this.ultimoFiltro = filtro;
    this.carregando.set(true);

    this.anotacaoService.listar(filtro).subscribe({
      next: (lista) => {
        this.anotacoes.set(lista);
        this.carregando.set(false);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao carregar anotações.'));
      }
    });
  }

  editar(id: number): void {
    this.router.navigate(['/anotacoes', id, 'editar']);
  }

  excluir(id: number): void {
    this.carregando.set(true);
    this.anotacaoService.excluir(id).subscribe({
      next: () => {
        this.notificacaoService.sucesso('Anotação excluída com sucesso!');
        this.buscar(this.ultimoFiltro);
      },
      error: (err) => {
        this.carregando.set(false);
        this.notificacaoService.erro(this.notificacaoService.extrairErro(err, 'Erro ao excluir anotação.'));
      }
    });
  }
}