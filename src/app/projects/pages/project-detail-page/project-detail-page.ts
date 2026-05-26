import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProjectsService } from '@projects/services/projects.service';
import { EmployeesService } from '@employees/services/employees.service';
import { TasksService } from '@tasks/services/tasks.service';

@Component({
  selector: 'app-project-detail-page',
  imports: [RouterLink],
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
      this.tasksService.delete(taskId);
    }
  }
}
