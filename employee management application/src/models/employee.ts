
import { LogClass } from "../decorators/logclass";
import { Required } from "../decorators/required";

// Type aliases
export type EmployeeStatus = "Active" | "OnLeave" | "Resigned";
export type Identifier = number | string;

// Interface
export interface IEmployee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
    status: EmployeeStatus;
    skills: string[];
    phone?: string;
}

// Employee class
@LogClass
export class Employee implements IEmployee {

    @Required
    public id: number;

    @Required
    public name: string;

    @Required
    public email: string;

    public salary: number;
    public department: string;
    public status: EmployeeStatus;
    public skills: string[];
    public phone?: string;

    constructor(
        id: number,
        name: string,
        email: string,
        salary: number,
        department: string,
        skills: string[] = [],
        phone?: string
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.salary = salary;
        this.department = department;
        this.status = "Active";
        this.skills = skills;
        this.phone = phone;
    }

    getAnnualSalary(): number {
        return this.salary * 12;
    }

    getDetails(): string {
        const phone = this.phone ?? "N/A";

        return `#${this.id} | ${this.name} | ${this.email} | ${this.department} | Salary: ${this.salary} | Status: ${this.status} | Phone: ${phone} | Skills: [${this.skills.join(", ")}]`;
    }
}
