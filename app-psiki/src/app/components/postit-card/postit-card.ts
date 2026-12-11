import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AnotacaoResponse } from '../../models/anotacao.model';

@Component({
  selector: 'app-postit-card',
  templateUrl: './postit-card.html'
})
export class PostitCard {
  @Input({ required: true }) anotacao!: AnotacaoResponse;
  @Output() editar = new EventEmitter<number>();
  @Output() excluir = new EventEmitter<number>();
}