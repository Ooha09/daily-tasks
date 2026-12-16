"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Manager = void 0;
const Employee_1 = require("./Employee");
class Manager extends Employee_1.Employee {
    bonus;
    teamMembers = [];
    constructor(id, name, email, salary, department, bonus) {
        super(id, name, email, salary, department, ["Leadership", "Planning"]);
        this.bonus = bonus;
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
//# sourceMappingURL=department.js.map