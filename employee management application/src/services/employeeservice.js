"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const Employee_1 = require("../models/Employee");
const LogMethod_1 = require("../decorators/LogMethod");
class EmployeeService {
    employees = [];
    @LogMethod_1.LogMethod
    addEmployee(employee) {
        if (this.employees.some(e => e.id === employee.id)) {
            throw new Error(`Employee with id ${employee.id} already exists.`);
        }
        this.employees.push(employee);
    }
    @LogMethod_1.LogMethod
    updateSalary(id, newSalary) {
        const employee = this.findEmployee(id);
        if (!employee || newSalary <= 0) {
            return false;
        }
        employee.salary = newSalary;
        return true;
    }
    findEmployee(identifier) {
        return this.employees.find(e => e.id === identifier || e.email === identifier);
    }
    changeStatus(id, status) {
        const employee = this.findEmployee(id);
        if (employee) {
            employee.status = status;
        }
    }
    getEmployeesByDepartment(department) {
        return this.employees.filter(e => e.department === department);
    }
    getAllEmployees() {
        return this.employees;
    }
}
exports.EmployeeService = EmployeeService;
//# sourceMappingURL=employeeservice.js.map