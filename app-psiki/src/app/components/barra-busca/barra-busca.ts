import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-barra-busca',
  imports: [FormsModule],
  templateUrl: './barra-busca.html'
})
export class BarraBusca {
  @Input() placeholder = '';
  @Output() buscar = new EventEmitter<string>();

  termo = '';

  pesquisar(): void {
    this.buscar.emit(this.termo);
  }
}