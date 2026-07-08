import {
  Component,
  Input
} from '@angular/core';


@Component({
  selector: 'app-empty-state',

  standalone: true,

  imports: [],

  templateUrl: './empty-state.component.html',

  styleUrl: './empty-state.component.css'
})
export class EmptyStateComponent {

  @Input()
  title = 'Nenhum dado encontrado';


  @Input()
  message =
    'Não existem informações para os filtros selecionados.';

}