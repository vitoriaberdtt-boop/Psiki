import { Component } from '@angular/core';
import { NotificacaoService } from '../../services/notificacao.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.html'
})
export class Toast {
  constructor(public notificacaoService: NotificacaoService) {}
}