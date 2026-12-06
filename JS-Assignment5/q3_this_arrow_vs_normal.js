"use strict";

/**
 * Assignment 5 - Q3: `this` Binding in Arrow Functions vs Normal Functions
 *
 * Demonstrates why an arrow function method fails to bind `this` to the object,
 * resulting in `this.name` being `undefined`, and how a normal function fixes it.
 */

// 1. Broken version using an arrow function as an object method
const userBroken = {
  name: "Bhavishya",
  showName: () => {
    // WHY `this.name` IS UNDEFINED (or throws in strict mode if `this` is undefined):
    // Arrow functions do NOT have their own `this` binding.
    // Instead, they lexically inherit `this` from the surrounding enclosing scope.
    // In this file's top-level module/script scope under `"use strict"`, `this` is `{}` (in Node CommonJS)
    // or `undefined` (in ES modules/browser strict mode) — neither has a `.name` property.
    // Note: Using optional chaining `this?.name` safely prints `undefined` in both Node and browser strict mode.
    console.log("Arrow method this.name ->", this?.name);
  },
};

console.log("=== Arrow Function Method ===");
userBroken.showName(); // undefined

// 2. Fixed version using a normal function method
const userFixed = {
  name: "Bhavishya",
  showName: function () {
    // A regular function dynamically binds `this` to the object before the dot (`userFixed`)
    // when invoked as `userFixed.showName()`.
    console.log("Normal method this.name ->", this.name);
  },
};

console.log("\n=== Normal Function Method (Fixed) ===");
userFixed.showName(); // "Bhavishya"
