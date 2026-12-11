import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  selector: 'app-retrospectiva-page',
  styleUrl: './retrospectiva-page.scss',
  templateUrl: './retrospectiva-page.html',
})
export class RetrospectivaPage {
  protected readonly period = '19 a 25 de maio';
  protected readonly contentLabel = 'Conteúdo ilustrativo';

  protected readonly achievements: readonly string[] = [
    'Concluí 18 dos 24 hábitos que planejei.',
    'Registrei três atividades físicas durante a semana.',
  ];

  protected readonly specialMoments: readonly string[] = [
    'A caminhada tranquila no fim de semana trouxe espaço para respirar e estar presente.',
  ];

  protected readonly learnings: readonly string[] = [
    'Estou aprendendo que respeitar meu ritmo e descansar também são formas de seguir em frente.',
  ];

  protected readonly personalReflection =
    'Senti orgulho das escolhas que consegui fazer nesta semana. Quero levar essa gentileza comigo, sem transformar os próximos passos em cobranças.';

  protected readonly intentions: readonly string[] = [
    'Reservar alguns minutos para uma pausa durante o dia.',
    'Continuar com uma rotina de movimento que seja confortável.',
    'Celebrar cada passo possível, sem exigir perfeição.',
  ];
}
