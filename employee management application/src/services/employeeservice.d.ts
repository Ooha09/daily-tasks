import { Employee, Identifier, EmployeeStatus } from "../models/Employee";
export declare class EmployeeService {
    private employees;
    addEmployee(employee: Employee): void;
    updateSalary(id: number, newSalary: number): boolean;
    findEmployee(identifier: Identifier): Employee | undefined;
    changeStatus(id: number, status: EmployeeStatus): void;
    getEmployeesByDepartment(department: string): Employee[];
    getAllEmployees(): Employee[];
}
//# sourceMappingURL=employeeservice.d.ts.map