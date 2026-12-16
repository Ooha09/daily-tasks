import { Employee } from "./employee";

export class Manager extends Employee {     // named export
  private teamMembers: Employee[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    salary: number,
    department: string,
    public bonus: number
  ) {
    super(id, name, email, salary, department, ["Leadership", "Planning"]);
  }

  addTeamMember(employee: Employee): void {
    this.teamMembers.push(employee);
  }

  getTeamSize(): number {
    return this.teamMembers.length;
  }

  getDetails(): string {
    return `${super.getDetails()} | Role: Manager | Bonus: ${this.bonus} | Team size: ${this.getTeamSize()}`;
  }
}

 export default Manager;                     // default export (in addition)