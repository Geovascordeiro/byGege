import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ReflectionHighlight {
  readonly title: string;
  readonly text: string;
  readonly tone: string;
}

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-dashboard-weekly-reflection',
  styleUrl: './dashboard-weekly-reflection.scss',
  templateUrl: './dashboard-weekly-reflection.html',
})
export class DashboardWeeklyReflection {
  protected readonly highlights: readonly ReflectionHighlight[] = [
    {
      title: 'Pequenas conquistas',
      text: 'Você concluiu 18 dos 24 hábitos que planejou.',
      tone: 'sage',
    },
    {
      title: 'Momentos especiais',
      text: 'Uma caminhada tranquila trouxe espaço para respirar.',
      tone: 'lavender',
    },
    {
      title: 'O que estou aprendendo',
      text: 'Descansar também faz parte de cuidar de si.',
      tone: 'sand',
    },
  ];

  protected readonly reflectionPreview =
    'Nesta semana, percebi que pequenas escolhas e pausas também fazem parte do meu progresso.';
}
