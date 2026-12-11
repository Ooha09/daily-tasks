"use strict";
class SmartPhone {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    takePhoto() {
        console.log(this.brand, "is taking a photo.");
    }
    playMusic() {
        console.log(this.brand, "is playing music.");
    }
    displayBrand() {
        console.log("Mobile Brand:", this.brand);
    }
}
console.log("Multiple Inheritance Output");
const phone = new SmartPhone("Samsung");
phone.displayBrand();
phone.takePhoto();
phone.playMusic();
