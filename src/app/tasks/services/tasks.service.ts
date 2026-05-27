import { Injectable, signal } from '@angular/core';
import { Task } from '@tasks/interfaces/task.interface';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly STORAGE_KEY = 'app_tasks';
  private tasksSignal = signal<Task[]>([]);
  readonly tasks = this.tasksSignal.asReadonly();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      this.tasksSignal.set(JSON.parse(data));
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(this.tasksSignal())
    );
  }

  getAll(): Task[] {
    return this.tasksSignal();
  }

  getById(id: string): Task | undefined {
    return this.tasksSignal().find((t) => t.id === id);
  }

  getByProjectId(projectId: string): Task[] {
    return this.tasksSignal().filter((t) => t.projectId === projectId);
  }

  create(task: Omit<Task, 'id'> & { id?: string }): void {
    const newTask: Task = { id: task.id ?? crypto.randomUUID(), ...task };
    this.tasksSignal.update((list) => [...list, newTask]);
    this.saveToStorage();
  }

  update(id: string, changes: Partial<Task>): void {
    this.tasksSignal.update((list) =>
      list.map((t) => (t.id === id ? { ...t, ...changes } : t))
    );
    this.saveToStorage();
  }

  delete(id: string): void {
    this.tasksSignal.update((list) => list.filter((t) => t.id !== id));
    this.saveToStorage();
  }
}
