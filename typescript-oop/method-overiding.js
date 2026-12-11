"use strict";
class Animal {
    makeSound() {
        console.log("Animal makes a sound.");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Dog says: Woof Woof!");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Cat says: Meow Meow!");
    }
}
console.log("Method Overriding - Runtime Polymorphism");
const animal1 = new Dog();
const animal2 = new Cat();
const animal3 = new Animal();
animal1.makeSound();
animal2.makeSound();
animal3.makeSound();
