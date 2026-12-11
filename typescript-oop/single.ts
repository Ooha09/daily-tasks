
console.log("TypeScript program started!");

class Vehicle {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    display(): void {
        console.log("Vehicle Brand: " + this.brand);
    }
}

class Car extends Vehicle {
    model: string;

    constructor(brand: string, model: string) {
        super(brand);
        this.model = model;
    }

    showCar(): void {
        console.log("Car Model: " + this.model);
    }
}

const car = new Car("Toyota", "Innova");

console.log("Single Inheritance Output");

car.display();
car.showCar();
