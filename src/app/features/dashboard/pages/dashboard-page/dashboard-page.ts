import { Component } from '@angular/core';
import { DashboardCheckin } from '../../components/dashboard-checkin/dashboard-checkin';
import { DashboardGoals } from '../../components/dashboard-goals/dashboard-goals';
import { DashboardMovement } from '../../components/dashboard-movement/dashboard-movement';
import { DashboardRoutine } from '../../components/dashboard-routine/dashboard-routine';
import { DashboardWeeklyReflection } from '../../components/dashboard-weekly-reflection/dashboard-weekly-reflection';
import { DashboardWeeklySummary } from '../../components/dashboard-weekly-summary/dashboard-weekly-summary';
import { DashboardWelcome } from '../../components/dashboard-welcome/dashboard-welcome';

@Component({
  standalone: true,
  imports: [
    DashboardCheckin,
    DashboardGoals,
    DashboardMovement,
    DashboardRoutine,
    DashboardWeeklyReflection,
    DashboardWeeklySummary,
    DashboardWelcome,
  ],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.scss',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage {}
