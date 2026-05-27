import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProjectsService } from '@projects/services/projects.service';
import { EmployeesService } from '@employees/services/employees.service';
import { TasksService } from '@tasks/services/tasks.service';

@Component({
  selector: 'app-project-form-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './project-form-page.html',
  styleUrls: ['./project-form-page.scss'],
})
export class ProjectFormPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private projectsService = inject(ProjectsService);
  employeesService = inject(EmployeesService);
  tasksService = inject(TasksService);

  isEdit = false;
  projectId = '';
  selectedEmployees: string[] = [];
  selectedTasks: string[] = [];

  form = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    fechaInicio: ['', Validators.required],
    fechaFin: ['', Validators.required],
  });

  constructor() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.projectId = id;
      const project = this.projectsService.getById(id);
      if (project) {
        this.form.patchValue({
          nombre: project.nombre,
          descripcion: project.descripcion,
          fechaInicio: project.fechaInicio,
          fechaFin: project.fechaFin,
        });
        this.selectedEmployees = [...project.empleadosIds];
        this.selectedTasks = [...project.tareasIds];
      }
    }
  }

  isFieldInvalid(field: string): boolean {
    const control = this.form.get(field);
    return control ? control.invalid && control.touched : false;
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

  toggleTask(taskId: string): void {
    const idx = this.selectedTasks.indexOf(taskId);
    if (idx === -1) {
      this.selectedTasks.push(taskId);
    } else {
      this.selectedTasks.splice(idx, 1);
    }
  }

  isTaskSelected(taskId: string): boolean {
    return this.selectedTasks.includes(taskId);
  }

  isTaskOccupied(taskId: string): boolean {
    const task = this.tasksService.getById(taskId);
    return !!task?.projectId && task.projectId !== this.projectId;
  }

  getTaskProjectName(taskId: string): string {
    const task = this.tasksService.getById(taskId);
    if (task?.projectId) {
      const project = this.projectsService.getById(task.projectId);
      return project?.nombre ?? '—';
    }
    return '';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { nombre, descripcion, fechaInicio, fechaFin } = this.form.value;

    const oldEmpleadosIds = this.isEdit
      ? this.projectsService.getById(this.projectId)?.empleadosIds ?? []
      : [];
    const oldTareasIds = this.isEdit
      ? this.projectsService.getById(this.projectId)?.tareasIds ?? []
      : [];

    if (!this.isEdit) {
      this.projectId = crypto.randomUUID();
    }

    const projectData = {
      nombre: nombre!,
      descripcion: descripcion!,
      fechaInicio: fechaInicio!,
      fechaFin: fechaFin!,
      empleadosIds: this.selectedEmployees,
      tareasIds: this.selectedTasks,
    };

    if (this.isEdit) {
      this.projectsService.update(this.projectId, projectData);
    } else {
      this.projectsService.create({ id: this.projectId, ...projectData });
    }

    const addedEmployees = this.selectedEmployees.filter(
      (id) => !oldEmpleadosIds.includes(id)
    );
    const removedEmployees = oldEmpleadosIds.filter(
      (id) => !this.selectedEmployees.includes(id)
    );

    for (const empId of addedEmployees) {
      const emp = this.employeesService.getById(empId);
      if (emp) {
        this.employeesService.update(empId, {
          proyectosIds: [...emp.proyectosIds, this.projectId],
        });
      }
    }
    for (const empId of removedEmployees) {
      const emp = this.employeesService.getById(empId);
      if (emp) {
        this.employeesService.update(empId, {
          proyectosIds: emp.proyectosIds.filter(
            (p) => p !== this.projectId
          ),
        });
      }
    }

    const addedTasks = this.selectedTasks.filter(
      (id) => !oldTareasIds.includes(id)
    );
    const removedTasks = oldTareasIds.filter(
      (id) => !this.selectedTasks.includes(id)
    );

    for (const taskId of addedTasks) {
      const task = this.tasksService.getById(taskId);
      const oldProjectId = task?.projectId;
      this.tasksService.update(taskId, { projectId: this.projectId });
      if (oldProjectId && oldProjectId !== this.projectId) {
        const oldProject = this.projectsService.getById(oldProjectId);
        if (oldProject) {
          this.projectsService.update(oldProjectId, {
            tareasIds: oldProject.tareasIds.filter((t) => t !== taskId),
          });
        }
      }
      if (task?.empleadoId) {
        const emp = this.employeesService.getById(task.empleadoId);
        if (emp && !emp.proyectosIds.includes(this.projectId)) {
          this.employeesService.update(task.empleadoId, {
            proyectosIds: [...emp.proyectosIds, this.projectId],
          });
        }
      }
    }

    for (const taskId of removedTasks) {
      this.tasksService.update(taskId, { projectId: '' });
    }

    this.router.navigate(['/projects']);
  }
}
