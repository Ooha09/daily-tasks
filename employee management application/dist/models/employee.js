"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const logclass_1 = require("../decorators/logclass");
const required_1 = require("../decorators/required");
// Employee class
let Employee = class Employee {
    constructor(id, name, email, salary, department, skills = [], phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.salary = salary;
        this.department = department;
        this.status = "Active";
        this.skills = skills;
        this.phone = phone;
    }
    getAnnualSalary() {
        return this.salary * 12;
    }
    getDetails() {
        const phone = this.phone ?? "N/A";
        return `#${this.id} | ${this.name} | ${this.email} | ${this.department} | Salary: ${this.salary} | Status: ${this.status} | Phone: ${phone} | Skills: [${this.skills.join(", ")}]`;
    }
};
exports.Employee = Employee;
__decorate([
    required_1.Required
], Employee.prototype, "id", void 0);
__decorate([
    required_1.Required
], Employee.prototype, "name", void 0);
__decorate([
    required_1.Required
], Employee.prototype, "email", void 0);
exports.Employee = Employee = __decorate([
    logclass_1.LogClass
], Employee);
