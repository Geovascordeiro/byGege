import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

interface NavigationItem {
  readonly label: string;
  readonly iconPath: string;
  readonly route?: string;
}

@Component({
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  selector: 'app-main-layout',
  styleUrl: './main-layout.scss',
  templateUrl: './main-layout.html',
})
export class MainLayout {
  protected readonly navItems: readonly NavigationItem[] = [
    {
      label: 'Visão geral',
      iconPath: 'M3 10.5 12 3l9 7.5M5.5 9v11h13V9M9.5 20v-6h5v6',
      route: '/',
    },
    {
      label: 'Minha rotina',
      iconPath: 'M4 5.5h16v15H4zM8 3v5M16 3v5M4 10h16M8 14h3M8 17h6',
    },
    {
      label: 'Hábitos',
      iconPath: 'M12 20.5S4 16 4 10a4 4 0 0 1 7-2.6A4 4 0 0 1 18 10c0 6-6 10.5-6 10.5Z',
    },
    {
      label: 'Movimento',
      iconPath: 'M3 12h4l2.2-6 4.1 12 2.2-6H21',
    },
    {
      label: 'Objetivos',
      iconPath: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-4a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
    },
    {
      label: 'Diário',
      iconPath: 'M6 3.5h12v17H6zM9 8h6M9 12h6M9 16h4',
    },
    {
      label: 'Minha evolução',
      iconPath: 'M4 19.5h16M5.5 16l4-4 3 2 5.5-7M14.5 7H18v3.5',
    },
  ];

  protected readonly settingsIconPath =
    'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0-5v2m0 13v2m9-8h-2m-14 0H3m15.4-6.4L17 7.5m-10 10-1.4 1.4m12.8 0L17 17.5m-10-10L5.6 6.1';
}
