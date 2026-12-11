class Parent {
    display(): void {
        console.log("This is parent class");
    }
}

class Child1 extends Parent {
    show1(): void {
        console.log("This is first child class");
    }
}

class Child2 extends Parent {
    show2(): void {
        console.log("This is second child class");
    }
}

let obj1 = new Child1();
obj1.display();
obj1.show1();

let obj2 = new Child2();
obj2.display();
obj2.show2();
