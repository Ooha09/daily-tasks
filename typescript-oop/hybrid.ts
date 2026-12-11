
interface Researcher {
    conductResearch(): void;
}

class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    displayName(): void {
        console.log("Name:", this.name);
    }
}

class Student extends Person {
    course: string;

    constructor(name: string, course: string) {
        super(name);
        this.course = course;
    }

    study(): void {
        console.log(this.name, "is studying", this.course);
    }
}

class Employee extends Person {
    salary: number;

    constructor(name: string, salary: number) {
        super(name);
        this.salary = salary;
    }

    work(): void {
        console.log(this.name, "is working.");
        console.log("Salary:", this.salary);
    }
}

class ResearchStudent extends Student implements Researcher {
    researchTopic: string;

    constructor(name: string, course: string, researchTopic: string) {
        super(name, course);
        this.researchTopic = researchTopic;
    }

    conductResearch(): void {
        console.log("Research Topic:", this.researchTopic);
    }
}

console.log("Hybrid Inheritance Output");

const student = new Student("Praneeth", "Computer Science");
const employee = new Employee("Ramesh", 30000);
const researcher = new ResearchStudent(
    "Kiran",
    "Computer Science",
    "Artificial Intelligence"
);

console.log("\nStudent Details");
student.displayName();
student.study();

console.log("\nEmployee Details");
employee.displayName();
employee.work();

console.log("\nResearch Student Details");
researcher.displayName();
researcher.study();
researcher.conductResearch();
