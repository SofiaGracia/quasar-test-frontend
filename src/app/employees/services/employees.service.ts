import { Injectable } from '@angular/core';
import { Employee } from '@employees/interfaces/employee.interface';
import { BaseStorageService } from '@shared/services/base-storage.service';

@Injectable({ providedIn: 'root' })
export class EmployeesService extends BaseStorageService<Employee> {
  readonly employees = this.items;

  constructor() {
    super('app_employees');
  }
}
