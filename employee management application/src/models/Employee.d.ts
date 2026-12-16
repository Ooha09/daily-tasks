export type EmployeeStatus = "Active" | "OnLeave" | "Resigned";
export type Identifier = number | string;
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
export declare class Employee implements IEmployee {
    id: number;
    name: string;
    email: string;
    salary: number;
    department: string;
    status: EmployeeStatus;
    skills: string[];
    phone?: string;
    constructor(id: number, name: string, email: string, salary: number, department: string, skills?: string[], phone?: string);
    getAnnualSalary(): number;
    getDetails(): string;
}
//# sourceMappingURL=Employee.d.ts.map