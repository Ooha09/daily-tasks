import { Employee, Identifier, EmployeeStatus } from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export class EmployeeService {
  private employees: Employee[] = [];

  @LogMethod
  addEmployee(employee: Employee): void {
    if (this.employees.some(e => e.id === employee.id)) {
      throw new Error(`Employee with id ${employee.id} already exists.`);
    }
    this.employees.push(employee);
  }

  @LogMethod
  updateSalary(id: number, newSalary: number): boolean {
    const employee = this.findEmployee(id);
    if (!employee || newSalary <= 0) {
      return false;
    }
    employee.salary = newSalary;
    return true;
  }

  findEmployee(identifier: Identifier): Employee | undefined {
    return this.employees.find(e => e.id === identifier || e.email === identifier);
  }

  changeStatus(id: number, status: EmployeeStatus): void {
    const employee = this.findEmployee(id);
    if (employee) {
      employee.status = status;
    }
  }

  getEmployeesByDepartment(department: string): Employee[] {
    return this.employees.filter(e => e.department === department);
  }

  getAllEmployees(): Employee[] {
    return this.employees;
  }
}