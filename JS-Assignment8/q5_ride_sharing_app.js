"use strict";

// Q5. Ride-Sharing Application
// Models User -> Driver inheritance and Trip fare calculation with validation & try/catch.

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicleDetails) {
    super(name, rating);
    this.vehicleDetails = vehicleDetails;
  }

  getDriverInfo() {
    return `${this.name} (${this.rating}★) - ${this.vehicleDetails}`;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance, driver = null) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
    this.driver = driver;
  }

  calculateFare() {
    if (
      this.distance === undefined ||
      this.distance === null ||
      typeof this.distance !== "number" ||
      Number.isNaN(this.distance)
    ) {
      throw new Error("Distance must be provided as a valid number.");
    }
    if (this.distance < 0) {
      throw new Error(`Invalid distance (${this.distance} km): distance cannot be negative.`);
    }

    const baseFare = 30;
    const ratePerKm = 12;
    return Number((baseFare + this.distance * ratePerKm).toFixed(2));
  }
}

console.log("=== Q5: Ride-Sharing Application ===");

const driver = new Driver("Suresh Kumar", 4.9, "Maruti Swift Dzire (KA-01-AB-1234)");
console.log("Assigned Driver:", driver.getDriverInfo());

const tripsToTest = [
  new Trip("Indiranagar", "Koramangala", 7.5, driver),
  new Trip("MG Road", "Airport", -12, driver),
  new Trip("Whitefield", "Electronic City", undefined, driver),
];

tripsToTest.forEach((trip, index) => {
  try {
    const fare = trip.calculateFare();
    console.log(
      `Trip #${index + 1}: ${trip.fromLocation} -> ${trip.toLocation} (${trip.distance} km) | Fare: Rs.${fare}`
    );
  } catch (error) {
    console.error(
      `Trip #${index + 1} Error (${trip.fromLocation} -> ${trip.toLocation}): ${error.message}`
    );
  }
});
