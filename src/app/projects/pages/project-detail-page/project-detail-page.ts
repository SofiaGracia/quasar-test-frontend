import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProjectsService } from '@projects/services/projects.service';
import { EmployeesService } from '@employees/services/employees.service';
import { TasksService } from '@tasks/services/tasks.service';
import { TaskCardComponent } from '@shared/components/task-card/task-card';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink, TaskCardComponent],
  templateUrl: './project-detail-page.html',
  styleUrls: ['./project-detail-page.scss'],
})
export class ProjectDetailPage {
  private route = inject(ActivatedRoute);
  private projectsService = inject(ProjectsService);
  private employeesService = inject(EmployeesService);
  private tasksService = inject(TasksService);

  projectId = this.route.snapshot.params['id'];

  project = computed(() => this.projectsService.getById(this.projectId));

  employees = computed(() =>
    this.employeesService
      .getAll()
      .filter((e) => this.project()?.empleadosIds.includes(e.id))
  );

  tasks = computed(() =>
    this.tasksService
      .getAll()
      .filter((t) => this.project()?.tareasIds.includes(t.id))
  );

  deleteTask(taskId: string): void {
    if (confirm('¿Eliminar tarea?')) {
      const task = this.tasksService.getById(taskId);
      if (task?.empleadoId) {
        const emp = this.employeesService.getById(task.empleadoId);
        if (emp) {
          this.employeesService.update(task.empleadoId, {
            tareasIds: emp.tareasIds.filter((t) => t !== taskId),
          });
        }
      }
      if (task?.projectId) {
        const project = this.projectsService.getById(task.projectId);
        if (project) {
          this.projectsService.update(task.projectId, {
            tareasIds: project.tareasIds.filter((t) => t !== taskId),
          });
        }
      }
      this.tasksService.delete(taskId);
    }
  }
}
