import { Service, signal } from '@angular/core';

export interface ToastMensagem {
  id: number;
  texto: string;
  tipo: 'sucesso' | 'erro';
}

@Service()
export class NotificacaoService {
  private contador = 0;
  readonly mensagens = signal<ToastMensagem[]>([]);

  sucesso(texto: string): void {
    this.adicionar(texto, 'sucesso');
  }

  erro(texto: string): void {
    this.adicionar(texto, 'erro');
  }

  extrairErro(err: any, padrao = 'Ocorreu um erro inesperado.'): string {
    if (err?.error?.erros) {
      const detalhes = Object.values(err.error.erros).join(' | ');
      return detalhes || err.error.mensagem || padrao;
    }
    return err?.error?.mensagem || padrao;
  }

  private adicionar(texto: string, tipo: 'sucesso' | 'erro'): void {
    const id = ++this.contador;
    this.mensagens.update(lista => [...lista, { id, texto, tipo }]);
    setTimeout(() => {
      this.mensagens.update(lista => lista.filter(m => m.id !== id));
    }, 4000);
  }
}