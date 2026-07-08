import {
  Component,
  Input
} from '@angular/core';

import {
  DashboardInsight
} from '../../../core/models/dashboard.model';


@Component({
  selector: 'app-insight-card',

  standalone: true,

  imports: [],

  templateUrl: './insight-card.component.html',

  styleUrl: './insight-card.component.css'
})
export class InsightCardComponent {

  @Input({
    required: true
  })
  insight!: DashboardInsight;


  get severityLabel(): string {

    if (
      this.insight.severity === 'atencao'
    ) {

      return 'Atenção';
    }


    return 'Informação';
  }

}