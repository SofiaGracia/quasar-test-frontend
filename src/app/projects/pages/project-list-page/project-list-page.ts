import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '@projects/services/projects.service';
import { EmployeesService } from '@employees/services/employees.service';

@Component({
  selector: 'app-project-list-page',
  imports: [RouterLink],
  templateUrl: './project-list-page.html',
  styleUrls: ['./project-list-page.scss'],
})
export class ProjectListPage {
  private projectsService = inject(ProjectsService);
  private employeesService = inject(EmployeesService);
  projects = this.projectsService.projects;

  deleteProject(id: string): void {
    if (confirm('¿Eliminar proyecto?')) {
      const employees = this.employeesService
        .getAll()
        .filter((e) => e.proyectosIds.includes(id));
      for (const emp of employees) {
        this.employeesService.update(emp.id, {
          proyectosIds: emp.proyectosIds.filter((p) => p !== id),
        });
      }
      this.projectsService.delete(id);
    }
  }
}
