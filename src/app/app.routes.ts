
import { Routes } from '@angular/router';
import { MainLayout } from './core/layout/main-layout/main-layout';
import { DashboardPage } from './features/dashboard/pages/dashboard-page/dashboard-page';
import { RetrospectivaPage } from './features/retrospectiva/pages/retrospectiva-page/retrospectiva-page';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        component: DashboardPage,
      },
      {
        path: 'retrospectiva',
        component: RetrospectivaPage,
      },
    ],
  },
];
