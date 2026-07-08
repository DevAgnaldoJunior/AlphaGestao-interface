import {
  Component,
  Input
} from '@angular/core';


@Component({
  selector: 'app-metric-card',

  standalone: true,

  imports: [],

  templateUrl: './metric-card.component.html',

  styleUrl: './metric-card.component.css'
})
export class MetricCardComponent {

  @Input({
    required: true
  })
  title = '';


  @Input({
    required: true
  })
  value = '';


  @Input()
  description = '';


  @Input()
  icon = '';

}