import { Component } from '@angular/core';

interface ActivityDay {
  readonly label: string;
  readonly minutes: number;
}

@Component({
  standalone: true,
  selector: 'app-dashboard-movement',
  styleUrl: './dashboard-movement.scss',
  templateUrl: './dashboard-movement.html',
})
export class DashboardMovement {
  protected readonly days: readonly ActivityDay[] = [
    { label: 'Seg', minutes: 38 },
    { label: 'Ter', minutes: 70 },
    { label: 'Qua', minutes: 48 },
    { label: 'Qui', minutes: 90 },
    { label: 'Sex', minutes: 58 },
    { label: 'Sáb', minutes: 78 },
    { label: 'Dom', minutes: 35 },
  ];
}
