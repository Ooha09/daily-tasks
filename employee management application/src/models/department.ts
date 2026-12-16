import { Employee } from "./employee";

export class Department {

    employees: Employee[] = [];

    constructor(
        public name: string,
        public location: string
    ) {}

    addEmployee(employee: Employee): void {
        this.employees.push(employee);
    }

    getHeadCount(): number {
        return this.employees.length;
    }

    getTotalSalary(): number {
        return this.employees.reduce(
            (total, employee) => total + employee.salary,
            0
        );
    }
}