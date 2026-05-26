import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProjectsService } from '@projects/services/projects.service';
import { EmployeesService } from '@employees/services/employees.service';

@Component({
  selector: 'app-project-form-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './project-form-page.html',
  styleUrls: ['./project-form-page.scss'],
})
export class ProjectFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private projectsService = inject(ProjectsService);
  employeesService = inject(EmployeesService);

  isEdit = false;
  projectId = '';
  nombre = '';
  descripcion = '';
  fechaInicio = '';
  fechaFin = '';
  selectedEmployees: string[] = [];

  constructor() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.projectId = id;
      const project = this.projectsService.getById(id);
      if (project) {
        this.nombre = project.nombre;
        this.descripcion = project.descripcion;
        this.fechaInicio = project.fechaInicio;
        this.fechaFin = project.fechaFin;
        this.selectedEmployees = [...project.empleadosIds];
      }
    }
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
    const projectData = {
      nombre: this.nombre,
      descripcion: this.descripcion,
      fechaInicio: this.fechaInicio,
      fechaFin: this.fechaFin,
      empleadosIds: this.selectedEmployees,
      tareasIds: [] as string[],
    };

    if (this.isEdit) {
      this.projectsService.update(this.projectId, projectData);
    } else {
      this.projectsService.create(projectData);
    }
    this.router.navigate(['/projects']);
  }
}
