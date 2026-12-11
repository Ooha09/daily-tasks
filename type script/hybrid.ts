interface Employee {
    id: number;
    name: string;
    salary: number;
    displayDetails(): void;
    calculateSalary(): void;
}


class Developer implements Employee {

    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    displayDetails(): void {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
    }

    calculateSalary(): void {
        console.log("Salary:", this.salary);
    }

    writeCode(): void {
        console.log(this.name, "is writing code");
    }

    debugCode(): void {
        console.log(this.name, "is debugging code");
    }
}

class Test implements Employee {

    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    displayDetails(): void {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
    }

    calculateSalary(): void {
        console.log("Salary:", this.salary);
    }

    manualTesting(): void {
        console.log(this.name, "is doing manual testing");
    }

    findBugs(): void {
        console.log(this.name, "is finding bugs");
    }
}

class SeniorDeveloper extends Developer {

    reviewCode(): void {
        console.log(this.name, "is reviewing code");
    }

    designSystem(): void {
        console.log(this.name, "is designing system");
    }
}
class AutomationTester extends Test {

    writeTestScript(): void {
        console.log(this.name, "is writing test script");
    }

    executeScript(): void {
        console.log(this.name, "is executing test script");
    }
}

interface SeniorDeveloperTasks {
    reviewCode(): void;
    designSystem(): void;
}

interface AutomationTesterTasks {
    writeTestScript(): void;
    executeScript(): void;
}

class ProjectLead implements Employee,
    SeniorDeveloperTasks, AutomationTesterTasks {

    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    displayDetails(): void {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
    }

    calculateSalary(): void {
        console.log("Salary:", this.salary);
    }

    reviewCode(): void {
        console.log(this.name, "is reviewing code");
    }

    designSystem(): void {
        console.log(this.name, "is designing system");
    }

    writeTestScript(): void {
        console.log(this.name, "is writing test script");
    }

    executeScript(): void {
        console.log(this.name, "is executing test script");
    }

    assignTasks(): void {
        console.log(this.name, "is assigning tasks");
    }

    monitorProject(): void {
        console.log(this.name, "is monitoring project");
    }

    generateReport(): void {
        console.log(this.name, "is generating report");
    }
}


let d1 = new Developer(101, "Teja", 30000);
d1.writeCode();
d1.debugCode();


let s1 = new SeniorDeveloper(102, "Kittu", 50000);
s1.reviewCode();
s1.designSystem();

let tester = new Test(103, "Suresh", 40000);
tester.manualTesting();
tester.findBugs();

let a1 = new AutomationTester(104, "Ravi", 45000);
a1.writeTestScript();
a1.executeScript();

let p1 = new ProjectLead(105, "Raju", 80000);
p1.assignTasks();
p1.monitorProject();
p1.generateReport();