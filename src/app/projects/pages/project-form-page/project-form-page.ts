import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProjectsService } from '@projects/services/projects.service';
import { EmployeesService } from '@employees/services/employees.service';

@Component({
  selector: 'app-project-form-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './project-form-page.html',
  styleUrls: ['./project-form-page.scss'],
})
export class ProjectFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private projectsService = inject(ProjectsService);
  employeesService = inject(EmployeesService);

  isEdit = false;
  projectId = '';
  selectedEmployees: string[] = [];

  form = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    fechaInicio: ['', Validators.required],
    fechaFin: ['', Validators.required],
  });

  constructor() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.projectId = id;
      const project = this.projectsService.getById(id);
      if (project) {
        this.form.patchValue({
          nombre: project.nombre,
          descripcion: project.descripcion,
          fechaInicio: project.fechaInicio,
          fechaFin: project.fechaFin,
        });
        this.selectedEmployees = [...project.empleadosIds];
      }
    }
  }

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return control ? control.invalid && control.touched : false;
  }

  toggleEmployee(empId: string): void {
    const idx = this.selectedEmployees.indexOf(empId);
    if (idx === -1) {
      this.selectedEmployees.push(empId);
    } else {
      this.selectedEmployees.splice(idx, 1);
    }
  }

  isSelected(empId: string): boolean {
    return this.selectedEmployees.includes(empId);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { nombre, descripcion, fechaInicio, fechaFin } = this.form.value;

    const oldEmpleadosIds = this.isEdit
      ? this.projectsService.getById(this.projectId)?.empleadosIds ?? []
      : [];

    if (!this.isEdit) {
      this.projectId = crypto.randomUUID();
    }

    const projectData = {
      nombre: nombre!,
      descripcion: descripcion!,
      fechaInicio: fechaInicio!,
      fechaFin: fechaFin!,
      empleadosIds: this.selectedEmployees,
      tareasIds: [] as string[],
    };

    if (this.isEdit) {
      this.projectsService.update(this.projectId, projectData);
    } else {
      this.projectsService.create({ id: this.projectId, ...projectData });
    }

    const addedEmployees = this.selectedEmployees.filter(
      (id) => !oldEmpleadosIds.includes(id)
    );
    const removedEmployees = oldEmpleadosIds.filter(
      (id) => !this.selectedEmployees.includes(id)
    );

    for (const empId of addedEmployees) {
      const emp = this.employeesService.getById(empId);
      if (emp) {
        this.employeesService.update(empId, {
          proyectosIds: [...emp.proyectosIds, this.projectId],
        });
      }
    }
    for (const empId of removedEmployees) {
      const emp = this.employeesService.getById(empId);
      if (emp) {
        this.employeesService.update(empId, {
          proyectosIds: emp.proyectosIds.filter(
            (p) => p !== this.projectId
          ),
        });
      }
    }

    this.router.navigate(['/projects']);
  }
}
