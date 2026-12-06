"use strict";

/**
 * Assignment 5 - Q9: ES6 Class Inheritance vs Prototype Inheritance
 *
 * Rewrites the Person -> Student inheritance from Q5 using ES6 `class`,
 * `extends`, and `super()`, and demonstrates that ES6 classes are syntactic
 * sugar over JavaScript's prototype-based inheritance.
 */

// ============================================================================
// 1. Prototype-based Version (from Q5)
// ============================================================================
function PersonProto(name) {
  this.name = name;
}

PersonProto.prototype.printName = function () {
  return `Name: ${this.name}`;
};

function StudentProto(name, branch) {
  PersonProto.call(this, name);
  this.branch = branch;
}

StudentProto.prototype = Object.create(PersonProto.prototype);
StudentProto.prototype.constructor = StudentProto;

StudentProto.prototype.printBranch = function () {
  return `Branch: ${this.branch}`;
};

StudentProto.prototype.getDetails = function () {
  return `${this.printName()} | ${this.printBranch()}`;
};

// ============================================================================
// 2. ES6 Class-based Version (`extends` + `super()`)
// ============================================================================
class PersonClass {
  constructor(name) {
    this.name = name;
  }

  printName() {
    return `Name: ${this.name}`;
  }
}

class StudentClass extends PersonClass {
  constructor(name, branch) {
    // `super(name)` invokes PersonClass's constructor and initializes `this`
    super(name);
    this.branch = branch;
  }

  printBranch() {
    return `Branch: ${this.branch}`;
  }

  getDetails() {
    // `super.printName()` calls the parent method defined on PersonClass.prototype
    return `${super.printName()} | ${this.printBranch()}`;
  }
}

// ============================================================================
// 3. Equivalence Comparison
// ============================================================================
const protoStudent = new StudentProto("Ananya", "Computer Science");
const classStudent = new StudentClass("Ananya", "Computer Science");

console.log("=== Output Comparison ===");
console.log("Prototype version:", protoStudent.getDetails());
console.log("ES6 Class version:", classStudent.getDetails());

console.log("\n=== Prototype Equivalence Checks ===");
// Both versions place methods on `.prototype` and link child prototype -> parent prototype
console.log(
  "Class Student inherits from Person:",
  Object.getPrototypeOf(StudentClass.prototype) === PersonClass.prototype
);
console.log(
  "Proto Student inherits from Person:",
  Object.getPrototypeOf(StudentProto.prototype) === PersonProto.prototype
);
console.log("typeof StudentClass:", typeof StudentClass); // "function" — classes compile to constructor functions + prototypes
console.log("classStudent instanceof PersonClass:", classStudent instanceof PersonClass);
console.log("protoStudent instanceof PersonProto:", protoStudent instanceof PersonProto);
console.log(
  "Outputs match identically?",
  protoStudent.getDetails() === classStudent.getDetails()
);
