import { Injectable, signal } from '@angular/core';
import { Project } from '@projects/interfaces/project.interface';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly STORAGE_KEY = 'app_projects';
  private projectsSignal = signal<Project[]>([]);
  readonly projects = this.projectsSignal.asReadonly();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      this.projectsSignal.set(JSON.parse(data));
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(this.projectsSignal())
    );
  }

  getAll(): Project[] {
    return this.projectsSignal();
  }

  getById(id: string): Project | undefined {
    return this.projectsSignal().find((p) => p.id === id);
  }

  create(project: Omit<Project, 'id'> & { id?: string }): void {
    const newProject: Project = { id: project.id ?? crypto.randomUUID(), ...project };
    this.projectsSignal.update((list) => [...list, newProject]);
    this.saveToStorage();
  }

  update(id: string, changes: Partial<Project>): void {
    this.projectsSignal.update((list) =>
      list.map((p) => (p.id === id ? { ...p, ...changes } : p))
    );
    this.saveToStorage();
  }

  delete(id: string): void {
    this.projectsSignal.update((list) => list.filter((p) => p.id !== id));
    this.saveToStorage();
  }
}
