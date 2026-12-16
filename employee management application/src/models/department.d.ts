import { Employee } from "./Employee";
export declare class Manager extends Employee {
    bonus: number;
    private teamMembers;
    constructor(id: number, name: string, email: string, salary: number, department: string, bonus: number);
    addTeamMember(employee: Employee): void;
    getTeamSize(): number;
    getDetails(): string;
}
export default Manager;
//# sourceMappingURL=department.d.ts.map