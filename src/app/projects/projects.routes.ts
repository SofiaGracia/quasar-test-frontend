import { Routes } from '@angular/router';
import { ProjectListPage } from './pages/project-list-page/project-list-page';
import { ProjectDetailPage } from './pages/project-detail-page/project-detail-page';
import { ProjectFormPage } from './pages/project-form-page/project-form-page';

export const projectsRoutes: Routes = [
  {
    path: '',
    component: ProjectListPage,
  },
  {
    path: 'new',
    component: ProjectFormPage,
  },
  {
    path: ':id',
    component: ProjectDetailPage,
  },
  {
    path: ':id/edit',
    component: ProjectFormPage,
  },
];

export default projectsRoutes;
