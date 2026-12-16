"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const employee_1 = require("./models/employee");
const department_1 = require("./models/department"); // default import
const manager_1 = require("./models/manager"); // default import
const employeeservice_1 = require("./services/employeeservice");
// ---- Primitive types ----
const companyName = "TechNova Solutions";
const totalDepartments = 2;
const isHiring = true;
// ---- Object type ----
const company = { name: companyName, hiring: isHiring };
// ---- Function with parameter & return types ----
function formatCurrency(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
}
console.log(`\n===== ${company.name} | Departments: ${totalDepartments} | Hiring: ${company.hiring} =====\n`);
const service = new employeeservice_1.EmployeeService();
const itDept = new department_1.Department("it", "Hyderabad");
const hrDept = new department_1.Department("hr", "Vijayawada");
// ---- Create employees ----
const e1 = new employee_1.Employee(101, "Ravi Kumar", "ravi@technova.com", 45000, "IT", ["TypeScript", "Node.js"], "9876543210");
const e2 = new employee_1.Employee(102, "Sneha Reddy", "sneha@technova.com", 40000, "IT", ["Python"]);
const e3 = new employee_1.Employee(103, "Anil Varma", "anil@technova.com", 35000, "HR", ["Recruitment"]);
const mgr = new manager_1.Manager(1, "Priya Sharma", "priya@technova.com", 90000, "IT", 15000);
const sameMgr = mgr; // same class via named import
console.log("\n--- Adding employees (Method Decorator: addEmployee) ---");
service.addEmployee(e1);
service.addEmployee(e2);
service.addEmployee(e3);
service.addEmployee(mgr);
itDept.addEmployee(e1);
itDept.addEmployee(e2);
itDept.addEmployee(mgr);
hrDept.addEmployee(e3);
mgr.addTeamMember(e1);
sameMgr.addTeamMember(e2);
console.log("\n--- Updating salary (Method Decorator: updateSalary) ---");
const updated = service.updateSalary(101, 50000);
console.log(`Salary update successful? ${updated}`);
console.log(`New salary of Ravi: ${formatCurrency(e1.salary)}`);
console.log("\n--- Employee list ---");
service.getAllEmployees().forEach(e => console.log(e.getDetails()));
console.log("\n--- Search using union type (number | string) ---");
console.log("By id 102      :", service.findEmployee(102)?.name);
console.log("By email       :", service.findEmployee("anil@technova.com")?.name);
console.log("Not found      :", service.findEmployee(999)?.name ?? "No employee found");
console.log("\n--- Department summary ---");
[itDept, hrDept].forEach(d => console.log(`${d.name} (${d.location}) -> Head count: ${d.getHeadCount()}, Total salary: ${formatCurrency(d.getTotalSalary())}`));
console.log("\n--- Property Decorator validation (Required) ---");
try {
    new employee_1.Employee(104, "", "empty@technova.com", 30000, "IT");
}
catch (error) {
    console.log(error.message);
}
try {
    new employee_1.Employee(105, "Kiran", "   ", 30000, "HR");
}
catch (error) {
    console.log(error.message);
}
try {
    new employee_1.Employee(undefined, "Test User", "test@technova.com", 30000, "IT");
}
catch (error) {
    console.log(error.message);
}
console.log("\n--- Duplicate employee check ---");
try {
    service.addEmployee(new employee_1.Employee(101, "Duplicate", "dup@technova.com", 20000, "IT"));
}
catch (error) {
    console.log(error.message);
}
