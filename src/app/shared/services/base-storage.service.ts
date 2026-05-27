import { Injectable, signal } from '@angular/core';

export interface HasId {
  id: string;
}

@Injectable()
export abstract class BaseStorageService<T extends HasId> {
  private itemsSignal = signal<T[]>([]);
  readonly items = this.itemsSignal.asReadonly();

  constructor(private storageKey: string) {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      this.itemsSignal.set(JSON.parse(data));
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.itemsSignal()));
  }

  getAll(): T[] {
    return this.itemsSignal();
  }

  getById(id: string): T | undefined {
    return this.itemsSignal().find((item) => item.id === id);
  }

  create(item: Omit<T, 'id'> & { id?: string }): void {
    const newItem = { id: item.id ?? crypto.randomUUID(), ...item } as T;
    this.itemsSignal.update((list) => [...list, newItem]);
    this.saveToStorage();
  }

  update(id: string, changes: Partial<T>): void {
    this.itemsSignal.update((list) =>
      list.map((item) => (item.id === id ? { ...item, ...changes } : item))
    );
    this.saveToStorage();
  }

  delete(id: string): void {
    this.itemsSignal.update((list) => list.filter((item) => item.id !== id));
    this.saveToStorage();
  }
}
