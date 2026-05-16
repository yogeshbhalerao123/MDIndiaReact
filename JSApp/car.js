class Car {
  constructor(brand, speed) {
    this.brand = brand;
    this.speed = speed;
  }

  accelerate() {
    this.speed += 10;
    console.log(`${this.brand} is now going at ${this.speed} km/h`);
  }
}

// Example usage
const car1 = new Car("Toyota", 50);

car1.accelerate(); // 60
car1.accelerate(); // 70