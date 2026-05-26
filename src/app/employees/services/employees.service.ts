import { Injectable, signal } from '@angular/core';
import { Employee } from '@employees/interfaces/employee.interface';

@Injectable({ providedIn: 'root' })
export class EmployeesService {
  private readonly STORAGE_KEY = 'app_employees';
  private employeesSignal = signal<Employee[]>([]);
  readonly employees = this.employeesSignal.asReadonly();

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      this.employeesSignal.set(JSON.parse(data));
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(this.employeesSignal())
    );
  }

  getAll(): Employee[] {
    return this.employeesSignal();
  }

  getById(id: string): Employee | undefined {
    return this.employeesSignal().find((e) => e.id === id);
  }

  create(employee: Omit<Employee, 'id'> & { id?: string }): void {
    const newEmployee: Employee = {
      id: employee.id ?? crypto.randomUUID(),
      ...employee,
    };
    this.employeesSignal.update((list) => [...list, newEmployee]);
    this.saveToStorage();
  }

  update(id: string, changes: Partial<Employee>): void {
    this.employeesSignal.update((list) =>
      list.map((e) => (e.id === id ? { ...e, ...changes } : e))
    );
    this.saveToStorage();
  }

  delete(id: string): void {
    this.employeesSignal.update((list) => list.filter((e) => e.id !== id));
    this.saveToStorage();
  }
}
