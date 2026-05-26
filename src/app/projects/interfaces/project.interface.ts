export interface Project {
  id: string;
  nombre: string;
  descripcion: string;
  fechaInicio: string;
  fechaFin: string;
  empleadosIds: string[];
  tareasIds: string[];
}
