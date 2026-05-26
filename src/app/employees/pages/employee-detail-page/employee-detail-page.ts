import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeesService } from '@employees/services/employees.service';
import { ProjectsService } from '@projects/services/projects.service';

@Component({
  selector: 'app-employee-detail-page',
  imports: [RouterLink],
  templateUrl: './employee-detail-page.html',
  styleUrls: ['./employee-detail-page.scss'],
})
export class EmployeeDetailPage {
  private route = inject(ActivatedRoute);
  private employeesService = inject(EmployeesService);
  private projectsService = inject(ProjectsService);

  employeeId = this.route.snapshot.params['id'];

  employee = computed(() =>
    this.employeesService.getById(this.employeeId)
  );

  projects = computed(() =>
    this.projectsService
      .getAll()
      .filter((p) => this.employee()?.proyectosIds.includes(p.id))
  );
}
