import { Injectable, inject } from '@angular/core';
import { EmployeesService } from '@employees/services/employees.service';
import { ProjectsService } from '@projects/services/projects.service';
import { TasksService } from '@tasks/services/tasks.service';

@Injectable({ providedIn: 'root' })
export class SeedService {
  private employeesService = inject(EmployeesService);
  private projectsService = inject(ProjectsService);
  private tasksService = inject(TasksService);

  seed(): void {
    const hasData =
      this.employeesService.getAll().length > 0 ||
      this.projectsService.getAll().length > 0 ||
      this.tasksService.getAll().length > 0;

    if (hasData) return;

    const emp1Id = crypto.randomUUID();
    const emp2Id = crypto.randomUUID();
    const emp3Id = crypto.randomUUID();

    this.employeesService.create({
      id: emp1Id,
      nombre: 'Ana García',
      email: 'ana@test.com',
      puesto: 'Desarrolladora',
      proyectosIds: [],
      tareasIds: [],
    });
    this.employeesService.create({
      id: emp2Id,
      nombre: 'Carlos López',
      email: 'carlos@test.com',
      puesto: 'Diseñador',
      proyectosIds: [],
      tareasIds: [],
    });
    this.employeesService.create({
      id: emp3Id,
      nombre: 'Marta Ruiz',
      email: 'marta@test.com',
      puesto: 'Project Manager',
      proyectosIds: [],
      tareasIds: [],
    });

    const proj1Id = crypto.randomUUID();
    const proj2Id = crypto.randomUUID();

    this.projectsService.create({
      id: proj1Id,
      nombre: 'Web Corporativa',
      descripcion: 'Desarrollo del sitio web corporativo con Angular',
      fechaInicio: '2026-01-15',
      fechaFin: '2026-04-30',
      empleadosIds: [emp1Id, emp2Id],
      tareasIds: [],
    });
    this.projectsService.create({
      id: proj2Id,
      nombre: 'App Móvil',
      descripcion: 'Aplicación móvil para gestión de inventario',
      fechaInicio: '2026-03-01',
      fechaFin: '2026-07-15',
      empleadosIds: [emp1Id, emp3Id],
      tareasIds: [],
    });

    const task1Id = crypto.randomUUID();
    const task2Id = crypto.randomUUID();
    const task3Id = crypto.randomUUID();

    this.tasksService.create({
      id: task1Id,
      nombre: 'Maquetar landing page',
      descripcion: 'Crear los componentes de la página principal',
      estado: 'en-progreso',
      fechaCreacion: '2026-01-20',
      fechaLimite: '2026-02-15',
      empleadoId: emp2Id,
      projectId: proj1Id,
    });
    this.tasksService.create({
      id: task2Id,
      nombre: 'Implementar login',
      descripcion: 'Desarrollar el formulario de autenticación',
      estado: 'pendiente',
      fechaCreacion: '2026-02-01',
      fechaLimite: '2026-03-01',
      empleadoId: emp1Id,
      projectId: proj1Id,
    });
    this.tasksService.create({
      id: task3Id,
      nombre: 'Diseñar API REST',
      descripcion: 'Definir endpoints para el módulo de inventario',
      estado: 'completada',
      fechaCreacion: '2026-03-05',
      fechaLimite: '2026-03-20',
      empleadoId: emp1Id,
      projectId: proj2Id,
    });

    this.employeesService.update(emp1Id, {
      proyectosIds: [proj1Id, proj2Id],
      tareasIds: [task2Id, task3Id],
    });
    this.employeesService.update(emp2Id, {
      proyectosIds: [proj1Id],
      tareasIds: [task1Id],
    });
    this.employeesService.update(emp3Id, {
      proyectosIds: [proj2Id],
      tareasIds: [],
    });

    this.projectsService.update(proj1Id, {
      tareasIds: [task1Id, task2Id],
    });
    this.projectsService.update(proj2Id, {
      tareasIds: [task3Id],
    });
  }
}
