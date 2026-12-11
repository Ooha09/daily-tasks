
interface Camera {
    takePhoto(): void;
}

interface MusicPlayer {
    playMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    takePhoto(): void {
        console.log(this.brand, "is taking a photo.");
    }

    playMusic(): void {
        console.log(this.brand, "is playing music.");
    }

    displayBrand(): void {
        console.log("Mobile Brand:", this.brand);
    }
}

console.log("Multiple Inheritance Output");

const phone = new SmartPhone("Samsung");

phone.displayBrand();
phone.takePhoto();
phone.playMusic();
