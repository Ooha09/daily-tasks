"use strict";
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(this.name, "is eating.");
    }
}
class Dog extends Animal {
    breed;
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
    bark() {
        console.log(this.name, "is barking.");
    }
}
class Puppy extends Dog {
    age;
    constructor(name, breed, age) {
        super(name, breed);
        this.age = age;
    }
    displayDetails() {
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
