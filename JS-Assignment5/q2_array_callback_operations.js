"use strict";

/**
 * Assignment 5 - Q2: Higher-Order Function applyOperation
 *
 * Accepts an array and a callback operation function, returning a new array
 * with the operation applied to each element.
 */

/**
 * Applies a callback transformation to every element in an array.
 * @param {number[]} numbers - Input array of numbers
 * @param {(num: number, index: number) => number} operation - Callback function
 * @returns {number[]} Transformed array
 */
function applyOperation(numbers, operation) {
  if (!Array.isArray(numbers)) {
    throw new TypeError("First argument must be an array.");
  }
  if (typeof operation !== "function") {
    throw new TypeError("Second argument must be a callback function.");
  }

  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    result.push(operation(numbers[i], i));
  }
  return result;
}

const inputNumbers = [1, 2, 3, 4];

// Callback 1: Double each number
const double = (n) => n * 2;
const doubledNumbers = applyOperation(inputNumbers, double);

// Callback 2: Square each number
const square = (n) => n * n;
const squaredNumbers = applyOperation(inputNumbers, square);

console.log("Original array:", inputNumbers);
console.log("Doubled:", doubledNumbers); // [2, 4, 6, 8]
console.log("Squared:", squaredNumbers); // [1, 4, 9, 16]
