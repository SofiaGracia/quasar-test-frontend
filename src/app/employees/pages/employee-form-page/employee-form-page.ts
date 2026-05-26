import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmployeesService } from '@employees/services/employees.service';

@Component({
  selector: 'app-employee-form-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './employee-form-page.html',
  styleUrls: ['./employee-form-page.scss'],
})
export class EmployeeFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private employeesService = inject(EmployeesService);

  isEdit = false;
  employeeId = '';
  nombre = '';
  email = '';
  puesto = '';

  constructor() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.employeeId = id;
      const employee = this.employeesService.getById(id);
      if (employee) {
        this.nombre = employee.nombre;
        this.email = employee.email;
        this.puesto = employee.puesto;
      }
    }
  }

  onSubmit(): void {
    if (this.isEdit) {
      this.employeesService.update(this.employeeId, {
        nombre: this.nombre,
        email: this.email,
        puesto: this.puesto,
      });
    } else {
      this.employeesService.create({
        nombre: this.nombre,
        email: this.email,
        puesto: this.puesto,
        proyectosIds: [],
        tareasIds: [],
      });
    }
    this.router.navigate(['/employees']);
  }
}
