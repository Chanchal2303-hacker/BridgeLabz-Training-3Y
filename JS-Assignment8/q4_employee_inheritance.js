"use strict";

// Q4. Employee Inheritance
// Demonstrates inheritance (extends/super) and runtime polymorphism via method overriding.

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    return `${this.name} is working on daily tasks in the ${this.department} department.`;
  }
}

class Manager extends Employee {
  constructor(name, department, teamSize = 5) {
    super(name, department);
    this.teamSize = teamSize;
  }

  // Overrides Employee.prototype.work() for polymorphic behavior at runtime.
  work() {
    return `${this.name} (Manager) is leading a team of ${this.teamSize} in ${this.department} and reviewing sprint goals.`;
  }
}

console.log("=== Q4: Employee Inheritance & Runtime Polymorphism ===");

// Storing both base Employee and subclass Manager instances in the same collection.
const staff = [
  new Employee("Rohan", "Engineering"),
  new Employee("Neha", "Design"),
  new Manager("Vikram", "Engineering", 8),
  new Manager("Ananya", "Product", 6),
];

// Calling work() invokes the runtime-specific implementation for each object.
staff.forEach((member) => {
  console.log(member.work());
});
