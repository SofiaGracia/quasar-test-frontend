import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TaskStatus } from '@tasks/interfaces/task.interface';
import { TasksService } from '@tasks/services/tasks.service';
import { EmployeesService } from '@employees/services/employees.service';
import { ProjectsService } from '@projects/services/projects.service';

@Component({
  selector: 'app-task-form-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './task-form-page.html',
  styleUrls: ['./task-form-page.scss'],
})
export class TaskFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private tasksService = inject(TasksService);
  employeesService = inject(EmployeesService);
  projectsService = inject(ProjectsService);

  isEdit = false;
  taskId = '';
  fechaCreacion = '';

  form = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    estado: ['pendiente'],
    fechaLimite: [''],
    empleadoId: [''],
    proyectoId: [''],
  });

  constructor() {
    const proyectoParam = this.route.snapshot.queryParams['proyectoId'];
    if (proyectoParam) {
      this.form.patchValue({ proyectoId: proyectoParam });
    }

    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.taskId = id;
      const task = this.tasksService.getById(id);
      if (task) {
        this.form.patchValue({
          nombre: task.nombre,
          descripcion: task.descripcion,
          estado: task.estado,
          fechaLimite: task.fechaLimite,
          empleadoId: task.empleadoId,
          proyectoId: task.proyectoId,
        });
        this.fechaCreacion = task.fechaCreacion;
      }
    }
  }

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return control ? control.invalid && control.touched : false;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { nombre, descripcion, estado, fechaLimite, empleadoId, proyectoId } =
      this.form.value;

    if (this.isEdit) {
      this.tasksService.update(this.taskId, {
        nombre: nombre!,
        descripcion: descripcion!,
        estado: estado as TaskStatus,
        fechaLimite: fechaLimite!,
        empleadoId: empleadoId!,
        proyectoId: proyectoId!,
      });
    } else {
      this.tasksService.create({
        nombre: nombre!,
        descripcion: descripcion!,
        estado: estado as TaskStatus,
        fechaCreacion: new Date().toISOString().split('T')[0],
        fechaLimite: fechaLimite!,
        empleadoId: empleadoId!,
        proyectoId: proyectoId!,
      });

      if (proyectoId) {
        const project = this.projectsService.getById(proyectoId);
        if (project) {
          this.projectsService.update(proyectoId, {
            tareasIds: [...project.tareasIds, this.taskId],
          });
        }
      }
    }
    this.router.navigate(['/tasks']);
  }
}
