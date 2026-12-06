"use strict";

/**
 * Assignment 5 - Q8: Custom Array.prototype.myMap()
 *
 * Implements a custom prototype method on Array.prototype that mirrors
 * the standard Array.prototype.map(callback, thisArg) behavior.
 */

/**
 * Custom map implementation on Array.prototype.
 * Note: Defined using a regular function (NOT an arrow function) so that `this`
 * dynamically binds to the array instance on which `.myMap()` is called.
 *
 * @template T, U
 * @param {(value: T, index: number, array: T[]) => U} callback
 * @param {*} [thisArg] Optional `this` value for the callback
 * @returns {U[]}
 */
Array.prototype.myMap = function (callback, thisArg) {
  if (typeof callback !== "function") {
    throw new TypeError(`${callback} is not a function`);
  }

  const length = this.length;
  const result = new Array(length);

  for (let i = 0; i < length; i++) {
    // Preserve sparse-array semantics just like built-in Array.prototype.map
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }

  return result;
};

console.log("=== Testing Custom Array.prototype.myMap ===");
const numbers = [1, 2, 3];
const doubled = numbers.myMap((num) => num * 2);
console.log("[1, 2, 3].myMap(num => num * 2) ->", doubled); // [2, 4, 6]

// Verify callback receives (element, index, array)
const detailed = ["a", "b", "c"].myMap((char, index, arr) => `${index}:${char}/${arr.length}`);
console.log("With index & array args ->", detailed);

// Verify `thisArg` support
const multiplierContext = { factor: 5 };
const scaled = [2, 4, 6].myMap(function (n) {
  return n * this.factor;
}, multiplierContext);
console.log("With thisArg { factor: 5 } ->", scaled);
