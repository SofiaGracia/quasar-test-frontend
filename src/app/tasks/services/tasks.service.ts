import { Injectable } from '@angular/core';
import { Task } from '@tasks/interfaces/task.interface';
import { BaseStorageService } from '@shared/services/base-storage.service';

@Injectable({ providedIn: 'root' })
export class TasksService extends BaseStorageService<Task> {
  readonly tasks = this.items;

  constructor() {
    super('app_tasks');
  }

  getByProjectId(projectId: string): Task[] {
    return this.getAll().filter((t) => t.projectId === projectId);
  }
}
