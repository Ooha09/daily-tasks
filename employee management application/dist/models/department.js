"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(name, location) {
        this.name = name;
        this.location = location;
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    getHeadCount() {
        return this.employees.length;
    }
    getTotalSalary() {
        return this.employees.reduce((total, employee) => total + employee.salary, 0);
    }
}
exports.Department = Department;
