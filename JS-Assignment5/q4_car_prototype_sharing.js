"use strict";

/**
 * Assignment 5 - Q4: Constructor Function & Prototype Method Sharing
 *
 * Demonstrates attaching getDetails() to Car.prototype so every Car instance
 * shares a single function reference in memory instead of duplicating it per object.
 */

/**
 * Constructor function for creating Car instances.
 * When invoked with `new`, `this` refers to the newly created object whose
 * internal [[Prototype]] links to `Car.prototype`.
 * @param {string} brand
 * @param {string} model
 */
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}

/**
 * Shared prototype method. Inside getDetails(), `this` dynamically resolves
 * to whichever Car instance invokes the method (e.g. car1 or car2).
 */
Car.prototype.getDetails = function () {
  console.log(`Car Brand: ${this.brand} | Model: ${this.model}`);
};

const car1 = new Car("Toyota", "Corolla");
const car2 = new Car("Honda", "Civic");

console.log("=== Calling Shared Prototype Method ===");
car1.getDetails();
car2.getDetails();

// Verify prototype sharing: both instances point to the exact same function object
console.log("\n=== Verifying Prototype Method Sharing ===");
console.log("car1.getDetails === car2.getDetails:", car1.getDetails === car2.getDetails);
console.log("car1 owns getDetails directly?", Object.prototype.hasOwnProperty.call(car1, "getDetails"));
console.log("Car.prototype owns getDetails?", Object.prototype.hasOwnProperty.call(Car.prototype, "getDetails"));
console.log("Object.getPrototypeOf(car1) === Car.prototype:", Object.getPrototypeOf(car1) === Car.prototype);
