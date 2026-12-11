import { Component } from '@angular/core';

interface GoalProgress {
  readonly label: string;
  readonly progress: number;
  readonly detail: string;
}

@Component({
  standalone: true,
  selector: 'app-dashboard-goals',
  styleUrl: './dashboard-goals.scss',
  templateUrl: './dashboard-goals.html',
})
export class DashboardGoals {
  protected readonly goals: readonly GoalProgress[] = [
    { label: 'Ler com mais frequência', progress: 65, detail: '13 de 20 dias' },
    { label: 'Movimentar o corpo', progress: 72, detail: '2 de 3 vezes' },
    { label: 'Cuidar do meu descanso', progress: 48, detail: '3 de 7 noites' },
  ];
}
