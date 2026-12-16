"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const employee_1 = require("./employee");
class Manager extends employee_1.Employee {
    constructor(id, name, email, salary, department, bonus) {
        super(id, name, email, salary, department, ["Leadership", "Planning"]);
        this.bonus = bonus;
        this.teamMembers = [];
    }
    addTeamMember(employee) {
        this.teamMembers.push(employee);
    }
    getTeamSize() {
        return this.teamMembers.length;
    }
    getDetails() {
        return `${super.getDetails()} | Role: Manager | Bonus: ${this.bonus} | Team size: ${this.getTeamSize()}`;
    }
}
exports.Manager = Manager;
exports.default = Manager; // default export (in addition)
