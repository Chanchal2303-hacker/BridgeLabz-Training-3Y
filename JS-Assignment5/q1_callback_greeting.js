"use strict";

/**
 * Assignment 5 - Q1: Callback Function Greeting Flow
 *
 * Demonstrates passing a function as an argument (callback) so it executes
 * only after the outer function finishes its primary task.
 */

/**
 * Callback function executed after greeting the user.
 */
function showEndMessage() {
  console.log("Welcome to the course!");
}

/**
 * Prints a personalized greeting and then invokes the supplied callback.
 * @param {string} name - Name of the user
 * @param {Function} callback - Function to invoke after greeting
 */
function greetUser(name, callback) {
  console.log(`Hello ${name}`);

  // Guard against non-function callbacks before invoking
  if (typeof callback === "function") {
    callback();
  }
}

console.log("=== Callback Execution Flow ===");
console.log("Step 1: Calling greetUser('Bhavishya', showEndMessage)");
greetUser("Bhavishya", showEndMessage);

console.log("\nStep 2: Calling greetUser with an inline arrow callback");
greetUser("Aarav", () => {
  console.log("Welcome to the course! (via inline callback)");
});
