"use strict";

/**
 * Assignment 6 - Q2: Task Scheduler: Micro vs Macro Challenge
 *
 * Visualizes JavaScript Event Loop execution priority:
 * Synchronous Call Stack -> Microtask Queue (Promises) -> Macrotask Queue (setTimeout).
 */

console.log("Start");

// Macrotask: scheduled in the Timer / Macrotask queue even with 0ms delay
setTimeout(() => {
  console.log("Macrotask: setTimeout() callback executed");
}, 0);

// Microtask: scheduled in the Microtask (Job) queue via Promise.then()
Promise.resolve().then(() => {
  console.log("Microtask: Promise.then() callback executed");
});

// Synchronous statement: executes immediately on the main call stack
console.log("Synchronous task: Direct console.log executed");

console.log("End");

/*
 * WHY MICROTASKS RUN BEFORE MACROTASKS:
 * 1. All synchronous code ("Start", "Synchronous task...", "End") runs first until
 *    the Call Stack is completely empty.
 * 2. Before moving on to the next Macrotask (like setTimeout), the Event Loop
 *    drains the ENTIRE Microtask Queue (all pending Promise.then/catch/finally callbacks).
 * 3. Only after the Microtask Queue is empty does the Event Loop pick one callback
 *    from the Macrotask Queue (setTimeout).
 *
 * Expected output order:
 *   Start
 *   Synchronous task: Direct console.log executed
 *   End
 *   Microtask: Promise.then() callback executed
 *   Macrotask: setTimeout() callback executed
 */
