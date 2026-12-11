import { Component } from '@angular/core';

interface MoodOption {
  readonly label: string;
  readonly expression: string;
}

@Component({
  standalone: true,
  selector: 'app-dashboard-checkin',
  styleUrl: './dashboard-checkin.scss',
  templateUrl: './dashboard-checkin.html',
})
export class DashboardCheckin {
  protected readonly moods: readonly MoodOption[] = [
    { label: 'Muito mal', expression: 'M8.5 15.5q3.5-4 7 0' },
    { label: 'Mal', expression: 'M8.5 15q3.5-2.5 7 0' },
    { label: 'Nem bem nem mal', expression: 'M8.5 14h7' },
    { label: 'Bem', expression: 'M8.5 14q3.5 2.5 7 0' },
    { label: 'Muito bem', expression: 'M8.5 14.5q3.5 4 7 0' },
  ];

  protected selectedMood: string | null = null;
  protected reflection = '';
  protected saveStatus = '';

  protected selectMood(label: string): void {
    this.selectedMood = label;
    this.saveStatus = '';
  }

  protected updateReflection(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLTextAreaElement) {
      this.reflection = target.value;
    }
  }

  protected saveCheckin(event: SubmitEvent): void {
    event.preventDefault();

    if (this.selectedMood === null) {
      return;
    }

    this.saveStatus = 'Check-in salvo nesta sessão.';
    this.selectedMood = null;
    this.reflection = '';
  }
}
