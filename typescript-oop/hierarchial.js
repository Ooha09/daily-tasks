"use strict";
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    displayName() {
        console.log("Person Name:", this.name);
    }
}
class Student extends Person {
    rollNumber;
    constructor(name, rollNumber) {
        super(name);
        this.rollNumber = rollNumber;
    }
    study() {
        console.log(this.name, "is studying.");
        console.log("Roll Number:", this.rollNumber);
    }
}
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    teach() {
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
