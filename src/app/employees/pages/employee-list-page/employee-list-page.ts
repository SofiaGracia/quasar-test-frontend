import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeesService } from '@employees/services/employees.service';

@Component({
  selector: 'app-employee-list-page',
  imports: [RouterLink],
  templateUrl: './employee-list-page.html',
  styleUrls: ['./employee-list-page.scss'],
})
export class EmployeeListPage {
  private employeesService = inject(EmployeesService);
  employees = this.employeesService.employees;

  deleteEmployee(id: string): void {
    if (confirm('¿Eliminar empleado?')) {
      this.employeesService.delete(id);
    }
  }
}
