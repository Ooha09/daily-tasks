
class Animal {
    makeSound(): void {
        console.log("Animal makes a sound.");
    }
}

class Dog extends Animal {
    override makeSound(): void {
        console.log("Dog says: Woof Woof!");
    }
}

class Cat extends Animal {
    override makeSound(): void {
        console.log("Cat says: Meow Meow!");
    }
}

console.log("Method Overriding - Runtime Polymorphism");

const animal1: Animal = new Dog();
const animal2: Animal = new Cat();
const animal3: Animal = new Animal();

animal1.makeSound();
animal2.makeSound();
animal3.makeSound();
