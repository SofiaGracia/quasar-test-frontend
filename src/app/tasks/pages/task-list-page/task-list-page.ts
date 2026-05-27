import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TasksService } from '@tasks/services/tasks.service';
import { EmployeesService } from '@employees/services/employees.service';
import { ProjectsService } from '@projects/services/projects.service';
import { FormsModule } from '@angular/forms';
import { TaskStatus } from '@tasks/interfaces/task.interface';

@Component({
  selector: 'app-task-list-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './task-list-page.html',
  styleUrls: ['./task-list-page.scss'],
})
export class TaskListPage {
  private tasksService = inject(TasksService);
  private employeesService = inject(EmployeesService);
  private projectsService = inject(ProjectsService);

  filterStatus = signal<string>('');

  tasks = computed(() => {
    const list = this.tasksService.getAll();
    const filter = this.filterStatus();
    if (filter) {
      return list.filter((t) => t.estado === filter);
    }
    return list;
  });

  getEmployeeName(id: string): string {
    return this.employeesService.getById(id)?.nombre ?? '—';
  }

  deleteTask(id: string): void {
    if (confirm('¿Eliminar tarea?')) {
      const task = this.tasksService.getById(id);
      if (task?.empleadoId) {
        const emp = this.employeesService.getById(task.empleadoId);
        if (emp) {
          this.employeesService.update(task.empleadoId, {
            tareasIds: emp.tareasIds.filter((t) => t !== id),
          });
        }
      }
      if (task?.projectId) {
        const project = this.projectsService.getById(task.projectId);
        if (project) {
          this.projectsService.update(task.projectId, {
            tareasIds: project.tareasIds.filter((t) => t !== id),
          });
        }
      }
      this.tasksService.delete(id);
    }
  }

  updateStatus(id: string, estado: TaskStatus): void {
    this.tasksService.update(id, { estado });
  }
}
