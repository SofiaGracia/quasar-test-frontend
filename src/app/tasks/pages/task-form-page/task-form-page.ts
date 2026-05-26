import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TasksService } from '@tasks/services/tasks.service';
import { EmployeesService } from '@employees/services/employees.service';
import { ProjectsService } from '@projects/services/projects.service';

@Component({
  selector: 'app-task-form-page',
  imports: [RouterLink, FormsModule],
  templateUrl: './task-form-page.html',
  styleUrls: ['./task-form-page.scss'],
})
export class TaskFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private tasksService = inject(TasksService);
  employeesService = inject(EmployeesService);
  projectsService = inject(ProjectsService);

  isEdit = false;
  taskId = '';
  nombre = '';
  descripcion = '';
  estado: 'pendiente' | 'en-progreso' | 'completada' = 'pendiente';
  fechaCreacion = '';
  fechaLimite = '';
  empleadoId = '';
  proyectoId = '';

  constructor() {
    const proyectoParam = this.route.snapshot.queryParams['proyectoId'];
    if (proyectoParam) {
      this.proyectoId = proyectoParam;
    }

    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.taskId = id;
      const task = this.tasksService.getById(id);
      if (task) {
        this.nombre = task.nombre;
        this.descripcion = task.descripcion;
        this.estado = task.estado;
        this.fechaCreacion = task.fechaCreacion;
        this.fechaLimite = task.fechaLimite;
        this.empleadoId = task.empleadoId;
        this.proyectoId = task.proyectoId;
      }
    }
  }

  onSubmit(): void {
    if (this.isEdit) {
      this.tasksService.update(this.taskId, {
        nombre: this.nombre,
        descripcion: this.descripcion,
        estado: this.estado,
        fechaLimite: this.fechaLimite,
        empleadoId: this.empleadoId,
        proyectoId: this.proyectoId,
      });
    } else {
      this.tasksService.create({
        nombre: this.nombre,
        descripcion: this.descripcion,
        estado: this.estado,
        fechaCreacion: new Date().toISOString().split('T')[0],
        fechaLimite: this.fechaLimite,
        empleadoId: this.empleadoId,
        proyectoId: this.proyectoId,
      });

      if (this.proyectoId) {
        const project = this.projectsService.getById(this.proyectoId);
        if (project) {
          this.projectsService.update(this.proyectoId, {
            tareasIds: [...project.tareasIds, this.taskId],
          });
        }
      }
    }
    this.router.navigate(['/tasks']);
  }
}
