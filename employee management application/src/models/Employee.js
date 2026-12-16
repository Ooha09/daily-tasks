"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
const LogClass_1 = __importDefault(require("../decorators/LogClass")); // default import
const Required_1 = require("../decorators/Required"); // named import
@LogClass_1.default
class Employee {
    @Required_1.Required
    id;
    @Required_1.Required
    name;
    @Required_1.Required
    email;
    salary;
    department;
    status;
    skills;
    phone;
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
}
exports.Employee = Employee;
//# sourceMappingURL=Employee.js.map