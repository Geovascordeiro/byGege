import { Component } from '@angular/core';

interface RoutineTask {
  readonly label: string;
  readonly time: string;
  readonly completed: boolean;
}

@Component({
  standalone: true,
  selector: 'app-dashboard-routine',
  styleUrl: './dashboard-routine.scss',
  templateUrl: './dashboard-routine.html',
})
export class DashboardRoutine {
  protected readonly tasks: readonly RoutineTask[] = [
    { label: 'Alongamento matinal', time: '08:00', completed: true },
    { label: 'Tomar um copo de água', time: '08:30', completed: true },
    { label: 'Pausa para respirar', time: '12:00', completed: false },
    { label: 'Leitura antes de dormir', time: '21:00', completed: false },
  ];
}
