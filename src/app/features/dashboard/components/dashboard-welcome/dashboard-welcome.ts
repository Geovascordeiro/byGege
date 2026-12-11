import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-dashboard-welcome',
  styleUrl: './dashboard-welcome.scss',
  templateUrl: './dashboard-welcome.html',
})
export class DashboardWelcome {
  protected readonly greeting = 'Bom dia, Geo';
  protected readonly date = 'Quarta-feira, 21 de maio';
  protected readonly subtitle = 'Que bom ter você por aqui. Vamos com calma, no seu ritmo.';
}
