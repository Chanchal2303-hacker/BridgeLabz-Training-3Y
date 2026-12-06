"use strict";

/**
 * Assignment 5 - Q7: Closures — makeMultiplier(multiplier)
 *
 * Demonstrates how an inner function retains access to its outer function's
 * lexical environment even after the outer function has finished executing.
 */

/**
 * Creates a specialized multiplier function closed over `multiplier`.
 * @param {number} multiplier - Factor remembered by the returned function
 * @returns {(num: number) => number}
 */
function makeMultiplier(multiplier) {
  // HOW CLOSURE WORKS:
  // When `makeMultiplier(3)` runs, a local variable `multiplier = 3` is created
  // in its lexical scope. Normally, local variables are garbage-collected after a
  // function returns. However, because the returned inner arrow function references
  // `multiplier`, JavaScript preserves that outer lexical environment as a "closure"
  // attached to the returned function.
  return function (number) {
    return number * multiplier;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);
const tenTimes = makeMultiplier(10);

console.log("=== Closure Multiplier Examples ===");
console.log("triple(5) =", triple(5));     // 15
console.log("double(8) =", double(8));     // 16
console.log("tenTimes(7) =", tenTimes(7)); // 70

// Each call to makeMultiplier creates an independent closure with its own `multiplier`
console.log("triple(10) =", triple(10));   // 30 (still remembers multiplier = 3)
console.log("double(10) =", double(10));   // 20 (remembers multiplier = 2)
