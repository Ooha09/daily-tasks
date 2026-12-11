
console.log("Student Information Management Application");

// Identifiers: studentName, studentAge
// Keywords: let, const, var
// Literals: "Praneeth", 21, true
// Operators: +, -, *, /, =
// Separators: (), {}, [], ;

// Single-line comment.

/*
   Multi-line comment.
   JavaScript comments explain the program.
*/

let studentName = "Praneeth";
let studentAge = 21;
let marks = 85;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Total Marks:", marks);

let total = 100 + 50;
console.log("Addition using operator:", total);


// var can be redeclared and reassigned.

var college = "ABC Engineering College";
var college = "XYZ Engineering College";

college = "ABC Engineering College";

console.log("Var Example:", college);

// let can be reassigned but cannot be redeclared
// in the same scope.

let course = "ECE";
course = "Computer Science";

console.log("Let Example:", course);

// const cannot be reassigned or redeclared.

const country = "India";

console.log("Const Example:", country);

let semester = 5;
semester = 6;

console.log("Updated Semester:", semester);


// var hoisting example.

console.log("Var before declaration:", studentClass);

var studentClass = "Third Year";

console.log("Var after declaration:", studentClass);

// let hoisting example.

try {
    console.log(letExample);
} catch (error) {
    console.log("Let Hoisting:", error.name);
}

let letExample = "Let Declaration";

console.log("Let after declaration:", letExample);

// const hoisting example.

try {
    console.log(constExample);
} catch (error) {
    console.log("Const Hoisting:", error.name);
}

const constExample = "Const Declaration";

console.log("Const after declaration:", constExample);


// Different JavaScript data types.

let numberValue = 95;
let stringValue = "Student Management";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("StudentID");

let objectValue = {
    name: "Praneeth",
    age: 21,
    course: "ECE"
};

console.log("Number:", numberValue, typeof numberValue);
console.log("String:", stringValue, typeof stringValue);
console.log("Boolean:", booleanValue, typeof booleanValue);
console.log("Undefined:", undefinedValue, typeof undefinedValue);
console.log("Null:", nullValue, typeof nullValue);
console.log("BigInt:", bigIntValue, typeof bigIntValue);
console.log("Symbol:", symbolValue, typeof symbolValue);
console.log("Object:", objectValue, typeof objectValue);


// Creating an array with 10 student names.

let students = [
    "Praneeth",
    "Rahul",
    "Arjun",
    "Sneha",
    "Priya",
    "Kiran",
    "Divya",
    "Ravi",
    "Anjali",
    "Manoj"
];

console.log("Original Array:", students);


// push() adds an element at the end.

let pushArray = [...students];
pushArray.push("Suresh");

console.log("After push():", pushArray);


// pop() removes the last element.

let popArray = [...students];
popArray.pop();

console.log("After pop():", popArray);


// shift() removes the first element.

let shiftArray = [...students];
shiftArray.shift();

console.log("After shift():", shiftArray);


// unshift() adds an element at the beginning.

let unshiftArray = [...students];
unshiftArray.unshift("Anil");

console.log("After unshift():", unshiftArray);


// slice() returns selected array elements.

let slicedStudents = students.slice(1, 5);

console.log("After slice():", slicedStudents);


// splice() adds or removes array elements.

let spliceArray = [...students];
spliceArray.splice(2, 1, "Karthik");

console.log("After splice():", spliceArray);


// indexOf() finds the index of an element.

console.log("Index of Priya:", students.indexOf("Priya"));


// includes() checks whether an element exists.

console.log("Is Rahul present?", students.includes("Rahul"));


// join() converts an array into a string.

let studentList = students.join(", ");

console.log("After join():", studentList);


// concat() combines two arrays.

let newStudents = ["Pooja", "Vamsi"];

let combinedStudents = students.concat(newStudents);

console.log("After concat():", combinedStudents);


// reverse() reverses array elements.

let reverseArray = [...students];

reverseArray.reverse();

console.log("After reverse():", reverseArray);


// sort() sorts elements alphabetically.

let sortedArray = [...students];

sortedArray.sort();

console.log("After sort():", sortedArray);


// forEach() executes a function for each element.

students.forEach(function(name) {
    console.log(name);
});


// map() creates a new array.

let upperCaseStudents = students.map(function(name) {
    return name.toUpperCase();
});

console.log("After map():", upperCaseStudents);


// filter() filters elements based on a condition.

let filteredStudents = students.filter(function(name) {
    return name.length > 5;
});

console.log("After filter():", filteredStudents);


// find() returns the first matching element.

let foundStudent = students.find(function(name) {
    return name.startsWith("P");
});

console.log("After find():", foundStudent);


// Creating a student information object.

let student = {
    name: "Praneeth",
    rollNumber: "22ECE001",
    department: "ECE",
    semester: 6,
    marks: 85
};

console.log("Student Details:", student);
console.log("Student Name:", student.name);
console.log("Roll Number:", student.rollNumber);
console.log("Department:", student.department);


// Displaying student names on the webpage.

function showStudents() {
    document.getElementById("studentOutput").innerHTML =
        students.join("<br>");
}

console.log("Program Completed");
