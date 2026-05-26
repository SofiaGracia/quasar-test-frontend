export type TaskStatus = 'pendiente' | 'en-progreso' | 'completada';

export interface Task {
  id: string;
  nombre: string;
  descripcion: string;
  estado: TaskStatus;
  fechaCreacion: string;
  fechaLimite: string;
  empleadoId: string;
  proyectoId: string;
}
