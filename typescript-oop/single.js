"use strict";
console.log("TypeScript program started!");
class Vehicle {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    display() {
        console.log("Vehicle Brand: " + this.brand);
    }
}
class Car extends Vehicle {
    model;
    constructor(brand, model) {
        super(brand);
        this.model = model;
    }
    showCar() {
        console.log("Car Model: " + this.model);
    }
}
const car = new Car("Toyota", "Innova");
console.log("Single Inheritance Output");
car.display();
car.showCar();
