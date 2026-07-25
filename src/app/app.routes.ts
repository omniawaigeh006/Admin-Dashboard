import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
  {
    path: 'overview',
    loadComponent: () => import('./pages/overview/overview.component').then((m) => m.OverviewComponent),
    title: 'Overview — Signal Room',
  },
  {
    path: 'analytics',
    loadComponent: () => import('./pages/analytics/analytics.component').then((m) => m.AnalyticsComponent),
    title: 'Analytics — Signal Room',
  },
  {
    path: 'users',
    loadComponent: () => import('./pages/users/users.component').then((m) => m.UsersComponent),
    title: 'Users — Signal Room',
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.component').then((m) => m.SettingsComponent),
    title: 'Settings — Signal Room',
  },
  { path: '**', redirectTo: 'overview' },
];
