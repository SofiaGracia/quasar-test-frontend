import { Routes } from '@angular/router';
import { TaskListPage } from './pages/task-list-page/task-list-page';
import { TaskFormPage } from './pages/task-form-page/task-form-page';

export const tasksRoutes: Routes = [
  {
    path: '',
    component: TaskListPage,
  },
  {
    path: 'new',
    component: TaskFormPage,
  },
  {
    path: ':id/edit',
    component: TaskFormPage,
  },
];

export default tasksRoutes;
