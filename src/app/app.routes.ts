import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login').then(m => m.Login)
  },
  {
    path: '',
    loadComponent: () =>
      import('./features/pages/layout/layout').then(m => m.Layout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/pages/dashboard/dashboard').then(m => m.Dashboard)
      },
      {
        path: 'entry',
        loadComponent: () =>
          import('./features/pages/accounts/entry').then(m => m.Entry)
      },
    ]
  },
  { path: '**', redirectTo: 'login' }
];
