
class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(this.name, "is eating.");
    }
}

class Dog extends Animal {
    breed: string;

    constructor(name: string, breed: string) {
        super(name);
        this.breed = breed;
    }

    bark(): void {
        console.log(this.name, "is barking.");
    }
}

class Puppy extends Dog {
    age: number;

    constructor(name: string, breed: string, age: number) {
        super(name, breed);
        this.age = age;
    }

    displayDetails(): void {
        console.log("Animal Name:", this.name);
        console.log("Dog Breed:", this.breed);
        console.log("Puppy Age:", this.age);
    }
}

console.log("Multilevel Inheritance Output");

const puppy = new Puppy("Tommy", "Labrador", 2);

puppy.eat();
puppy.bark();
puppy.displayDetails();
