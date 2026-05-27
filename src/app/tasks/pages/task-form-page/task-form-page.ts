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
    const newEmpleadoId = empleadoId || '';

    if (this.isEdit) {
      const oldTask = this.tasksService.getById(this.taskId);
      const oldEmpleadoId = oldTask?.empleadoId ?? '';

      this.tasksService.update(this.taskId, {
        nombre: nombre!,
        descripcion: descripcion!,
        estado: estado as TaskStatus,
        fechaLimite: fechaLimite!,
        empleadoId: newEmpleadoId,
      });

      if (oldEmpleadoId && oldEmpleadoId !== newEmpleadoId) {
        const oldEmp = this.employeesService.getById(oldEmpleadoId);
        if (oldEmp) {
          this.employeesService.update(oldEmpleadoId, {
            tareasIds: oldEmp.tareasIds.filter((t) => t !== this.taskId),
          });
        }
      }
      if (newEmpleadoId && newEmpleadoId !== oldEmpleadoId) {
        const newEmp = this.employeesService.getById(newEmpleadoId);
        if (newEmp) {
          this.employeesService.update(newEmpleadoId, {
            tareasIds: [...newEmp.tareasIds, this.taskId],
          });
        }
      }
    } else {
      const taskId = crypto.randomUUID();

      this.tasksService.create({
        id: taskId,
        nombre: nombre!,
        descripcion: descripcion!,
        estado: estado as TaskStatus,
        fechaCreacion: new Date().toISOString().split('T')[0],
        fechaLimite: fechaLimite!,
        empleadoId: newEmpleadoId,
        projectId: '',
      });

      if (newEmpleadoId) {
        const emp = this.employeesService.getById(newEmpleadoId);
        if (emp) {
          this.employeesService.update(newEmpleadoId, {
            tareasIds: [...emp.tareasIds, taskId],
          });
        }
      }
    }
    this.router.navigate(['/tasks']);
  }
}
