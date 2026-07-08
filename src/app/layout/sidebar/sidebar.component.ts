import {
  Component
} from '@angular/core';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';


interface ItemMenu {
  label: string;

  route: string;

  icon: string;
}


@Component({
  selector: 'app-sidebar',

  standalone: true,

  imports: [
    RouterLink,
    RouterLinkActive
  ],

  templateUrl: './sidebar.component.html',

  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

  readonly itemsMenu: ItemMenu[] = [
    {
      label: 'Dashboard',

      route: '/dashboard',

      icon: '▦'
    },

    {
      label: 'Transações',

      route: '/transactions',

      icon: '⇄'
    },

    {
      label: 'Faturas',

      route: '/invoices',

      icon: '▤'
    }
  ];

}