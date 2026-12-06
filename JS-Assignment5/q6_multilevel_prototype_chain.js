"use strict";

/**
 * Assignment 5 - Q6: Multi-Level Prototype Chain (Person -> Faculty -> Professor)
 *
 * Demonstrates a 3-level constructor inheritance hierarchy where a Professor
 * instance inherits properties and methods from both Faculty and Person.
 */

// Level 1: Person
function Person(name) {
  this.name = name;
}

Person.prototype.introduce = function () {
  console.log(`Hi, I am ${this.name}.`);
};

// Level 2: Faculty inherits from Person
function Faculty(name, department) {
  Person.call(this, name);
  this.department = department;
}

Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;

Faculty.prototype.getDepartment = function () {
  console.log(`${this.name} belongs to the ${this.department} department.`);
};

// Level 3: Professor inherits from Faculty
function Professor(name, department, specialization) {
  Faculty.call(this, name, department);
  this.specialization = specialization;
}

Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;

Professor.prototype.teach = function () {
  console.log(`Prof. ${this.name} teaches ${this.specialization}.`);
};

const prof = new Professor("Dr. Sharma", "Computer Science", "Distributed Systems");

console.log("=== Accessing All Methods Up the Prototype Chain ===");
prof.teach();         // Found on Professor.prototype
prof.getDepartment(); // Found on Faculty.prototype
prof.introduce();     // Found on Person.prototype

console.log("\n=== Prototype Chain Verification ===");
console.log("prof instanceof Professor:", prof instanceof Professor);
console.log("prof instanceof Faculty:", prof instanceof Faculty);
console.log("prof instanceof Person:", prof instanceof Person);
console.log("prof instanceof Object:", prof instanceof Object);

// Walk the prototype chain manually
let currentProto = Object.getPrototypeOf(prof);
const chain = [];
while (currentProto !== null) {
  chain.push(currentProto.constructor ? currentProto.constructor.name : "null");
  currentProto = Object.getPrototypeOf(currentProto);
}
console.log("Prototype Chain:", chain.join(" -> "));
