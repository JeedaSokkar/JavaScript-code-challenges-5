
class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  drive() {
    console.log(`Driving a ${this.make} ${this.model}`);
  }
}


class Car extends Vehicle {
  honk() {
    console.log("Honk!");
  }
}


const myCar = new Car("Toyota", "Corolla");
myCar.drive(); 
myCar.honk();   
