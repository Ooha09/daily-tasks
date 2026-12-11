"use strict";
class Person {
    name = "Praneeth";
    display() {
        console.log("Name: " + this.name);
    }
}
class Student extends Person {
    rollNo = 101;
    showRollNo() {
        console.log("Roll Number: " + this.rollNo);
    }
}
class Result extends Student {
    marks = 90;
    showMarks() {
        console.log("Marks: " + this.marks);
    }
}
let obj = new Result();
obj.display();
obj.showRollNo();
obj.showMarks();
