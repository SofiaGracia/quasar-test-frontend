import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EmployeesService } from '@employees/services/employees.service';
import { ProjectsService } from '@projects/services/projects.service';
import { TasksService } from '@tasks/services/tasks.service';

@Component({
  selector: 'app-employee-form-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './employee-form-page.html',
  styleUrls: ['./employee-form-page.scss'],
})
export class EmployeeFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private employeesService = inject(EmployeesService);
  projectsService = inject(ProjectsService);
  tasksService = inject(TasksService);

  isEdit = false;
  employeeId = '';
  selectedProjects: string[] = [];
  selectedTasks: string[] = [];

  form = this.fb.group({
    nombre: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    puesto: ['', Validators.required],
  });

  constructor() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.employeeId = id;
      const employee = this.employeesService.getById(id);
      if (employee) {
        this.form.patchValue({
          nombre: employee.nombre,
          email: employee.email,
          puesto: employee.puesto,
        });
        this.selectedProjects = [...employee.proyectosIds];
        this.selectedTasks = [...employee.tareasIds];
      }
    }
  }

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return control ? control.invalid && control.touched : false;
  }

  toggleProject(projId: string): void {
    const idx = this.selectedProjects.indexOf(projId);
    if (idx === -1) {
      this.selectedProjects.push(projId);
    } else {
      this.selectedProjects.splice(idx, 1);
    }
  }

  isProjectSelected(projId: string): boolean {
    return this.selectedProjects.includes(projId);
  }

  toggleTask(taskId: string): void {
    const idx = this.selectedTasks.indexOf(taskId);
    if (idx === -1) {
      this.selectedTasks.push(taskId);
    } else {
      this.selectedTasks.splice(idx, 1);
    }
  }

  isTaskSelected(taskId: string): boolean {
    return this.selectedTasks.includes(taskId);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { nombre, email, puesto } = this.form.value;

    if (this.isEdit) {
      this.employeesService.update(this.employeeId, {
        nombre: nombre!,
        email: email!,
        puesto: puesto!,
        proyectosIds: this.selectedProjects,
        tareasIds: this.selectedTasks,
      });
    } else {
      this.employeesService.create({
        nombre: nombre!,
        email: email!,
        puesto: puesto!,
        proyectosIds: this.selectedProjects,
        tareasIds: this.selectedTasks,
      });
    }
    this.router.navigate(['/employees']);
  }
}
