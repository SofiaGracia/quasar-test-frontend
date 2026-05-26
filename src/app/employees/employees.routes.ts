import { Routes } from '@angular/router';
import { EmployeeListPage } from './pages/employee-list-page/employee-list-page';
import { EmployeeDetailPage } from './pages/employee-detail-page/employee-detail-page';
import { EmployeeFormPage } from './pages/employee-form-page/employee-form-page';

export const employeesRoutes: Routes = [
  {
    path: '',
    component: EmployeeListPage,
  },
  {
    path: 'new',
    component: EmployeeFormPage,
  },
  {
    path: ':id',
    component: EmployeeDetailPage,
  },
  {
    path: ':id/edit',
    component: EmployeeFormPage,
  },
];

export default employeesRoutes;
