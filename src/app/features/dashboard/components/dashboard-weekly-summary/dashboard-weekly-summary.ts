import { Component } from '@angular/core';

interface WeeklyMetric {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly iconPath: string;
  readonly tone: string;
}

@Component({
  standalone: true,
  selector: 'app-dashboard-weekly-summary',
  styleUrl: './dashboard-weekly-summary.scss',
  templateUrl: './dashboard-weekly-summary.html',
})
export class DashboardWeeklySummary {
  protected readonly period = 'Semana atual · 19 a 25 de maio';

  protected readonly metrics: readonly WeeklyMetric[] = [
    {
      label: 'Hábitos concluídos',
      value: '18 / 24',
      detail: 'realizados / planejados',
      iconPath: 'M5 12.5 9.5 17 19 7.5',
      tone: 'sage',
    },
    {
      label: 'Atividades físicas',
      value: '3',
      detail: 'registradas na semana',
      iconPath: 'M3 12h4l2.2-6 4.1 12 2.2-6H21',
      tone: 'lavender',
    },
    {
      label: 'Metas em andamento',
      value: '3',
      detail: 'em andamento',
      iconPath: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
      tone: 'terracotta',
    },
    {
      label: 'Registros no diário',
      value: '5',
      detail: 'na semana',
      iconPath: 'M6 3.5h12v17H6zM9 8h6M9 12h6M9 16h4',
      tone: 'sand',
    },
  ];
}
