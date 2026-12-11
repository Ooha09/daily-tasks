
class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    displayName(): void {
        console.log("Person Name:", this.name);
    }
}

class Student extends Person {
    rollNumber: number;

    constructor(name: string, rollNumber: number) {
        super(name);
        this.rollNumber = rollNumber;
    }

    study(): void {
        console.log(this.name, "is studying.");
        console.log("Roll Number:", this.rollNumber);
    }
}

class Teacher extends Person {
    subject: string;

    constructor(name: string, subject: string) {
        super(name);
        this.subject = subject;
    }

    teach(): void {
        console.log(this.name, "is teaching", this.subject);
    }
}

console.log("Hierarchical Inheritance Output");

const student = new Student("Praneeth", 101);
const teacher = new Teacher("Ramesh", "Mathematics");

student.displayName();
student.study();

console.log("--------------------");

teacher.displayName();
teacher.teach();
