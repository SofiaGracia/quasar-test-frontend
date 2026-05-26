import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TaskStatus } from '@tasks/interfaces/task.interface';
import { TasksService } from '@tasks/services/tasks.service';
import { EmployeesService } from '@employees/services/employees.service';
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

  isEdit = false;
  taskId = '';
  fechaCreacion = '';

  form = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    estado: ['pendiente'],
    fechaLimite: [''],
    empleadoId: [''],
  });

  constructor() {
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

    const { nombre, descripcion, estado, fechaLimite, empleadoId } =
      this.form.value;

    if (this.isEdit) {
      this.tasksService.update(this.taskId, {
        nombre: nombre!,
        descripcion: descripcion!,
        estado: estado as TaskStatus,
        fechaLimite: fechaLimite!,
        empleadoId: empleadoId!,
      });
    } else {
      this.tasksService.create({
        nombre: nombre!,
        descripcion: descripcion!,
        estado: estado as TaskStatus,
        fechaCreacion: new Date().toISOString().split('T')[0],
        fechaLimite: fechaLimite!,
        empleadoId: empleadoId!,
      });
    }
    this.router.navigate(['/tasks']);
  }
}
