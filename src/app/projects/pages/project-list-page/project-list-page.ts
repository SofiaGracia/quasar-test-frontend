import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectsService } from '@projects/services/projects.service';

@Component({
  selector: 'app-project-list-page',
  imports: [RouterLink],
  templateUrl: './project-list-page.html',
  styleUrls: ['./project-list-page.scss'],
})
export class ProjectListPage {
  private projectsService = inject(ProjectsService);
  projects = this.projectsService.projects;

  deleteProject(id: string): void {
    if (confirm('¿Eliminar proyecto?')) {
      this.projectsService.delete(id);
    }
  }
}
