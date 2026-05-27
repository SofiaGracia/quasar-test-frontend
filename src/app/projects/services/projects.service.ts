import { Injectable } from '@angular/core';
import { Project } from '@projects/interfaces/project.interface';
import { BaseStorageService } from '@shared/services/base-storage.service';

@Injectable({ providedIn: 'root' })
export class ProjectsService extends BaseStorageService<Project> {
  readonly projects = this.items;

  constructor() {
    super('app_projects');
  }
}
