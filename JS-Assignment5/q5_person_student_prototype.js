"use strict";

/**
 * Assignment 5 - Q5: Prototypal Inheritance (Person -> Student)
 *
 * Demonstrates constructor stealing (`Person.call(this, name)`) for instance
 * properties and `Object.create(Person.prototype)` for prototype chain linking.
 */

/**
 * Base constructor: Person
 * @param {string} name
 */
function Person(name) {
  this.name = name;
}

Person.prototype.printName = function () {
  console.log(`Name: ${this.name}`);
};

/**
 * Derived constructor: Student inheriting from Person
 * @param {string} name
 * @param {string} branch
 */
function Student(name, branch) {
  // Borrow Person's constructor with `this` bound to the new Student instance
  Person.call(this, name);
  this.branch = branch;
}

// Link Student.prototype -> Person.prototype (forming the prototype chain)
Student.prototype = Object.create(Person.prototype);
// Restore constructor reference on Student.prototype
Student.prototype.constructor = Student;

Student.prototype.printBranch = function () {
  console.log(`Branch: ${this.branch}`);
};

Student.prototype.printStudentDetails = function () {
  console.log(`Student -> Name: ${this.name}, Branch: ${this.branch}`);
};

const student1 = new Student("Ananya", "Computer Science");

console.log("=== Student Methods & Inherited Person Methods ===");
student1.printName();           // Resolved up the prototype chain on Person.prototype
student1.printBranch();         // Resolved directly on Student.prototype
student1.printStudentDetails(); // Uses both inherited `name` and own `branch`

console.log("\n=== Prototype Chain Inspection ===");
console.log("student1 instanceof Student:", student1 instanceof Student);
console.log("student1 instanceof Person:", student1 instanceof Person);
console.log(
  "Prototype chain link (Student.prototype -> Person.prototype):",
  Object.getPrototypeOf(Student.prototype) === Person.prototype
);
