"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const logmethod_1 = require("../decorators/logmethod");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        if (this.employees.some(e => e.id === employee.id)) {
            throw new Error(`Employee with id ${employee.id} already exists.`);
        }
        this.employees.push(employee);
    }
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
__decorate([
    logmethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    logmethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
