import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmployeesService } from '@employees/services/employees.service';
import { TasksService } from '@tasks/services/tasks.service';
import { ProjectsService } from '@projects/services/projects.service';

@Component({
  selector: 'app-employee-list-page',
  imports: [RouterLink],
  templateUrl: './employee-list-page.html',
  styleUrls: ['./employee-list-page.scss'],
})
export class EmployeeListPage {
  private employeesService = inject(EmployeesService);
  private tasksService = inject(TasksService);
  private projectsService = inject(ProjectsService);
  employees = this.employeesService.employees;

  deleteEmployee(id: string): void {
    if (confirm('¿Eliminar empleado?')) {
      const assignedTasks = this.tasksService
        .getAll()
        .filter((t) => t.empleadoId === id);
      for (const task of assignedTasks) {
        this.tasksService.update(task.id, { empleadoId: '' });
      }

      const assignedProjects = this.projectsService
        .getAll()
        .filter((p) => p.empleadosIds.includes(id));
      for (const proj of assignedProjects) {
        this.projectsService.update(proj.id, {
          empleadosIds: proj.empleadosIds.filter((e) => e !== id),
        });
      }

      this.employeesService.delete(id);
    }
  }
}
