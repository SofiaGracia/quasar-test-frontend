import { Routes } from '@angular/router';
import { authGuard } from './auth/guards/auth.guard';
import { MainLayout } from './shared/layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes'),
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      {
        path: 'projects',
        loadChildren: () => import('./projects/projects.routes'),
      },
      {
        path: 'tasks',
        loadChildren: () => import('./tasks/tasks.routes'),
      },
      {
        path: 'employees',
        loadChildren: () => import('./employees/employees.routes'),
      },
      {
        path: '',
        redirectTo: 'projects',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'projects',
  },
];
