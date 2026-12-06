"use strict";

/**
 * Assignment 6 - Q9: Debugging the Event Loop
 *
 * PREDICTED OUTPUT ORDER (written before running):
 *   1. "Script start"
 *   2. "Script end"
 *   3. "Promise callback"
 *   4. "Timeout callback"
 *
 * EXPLANATION:
 * - `console.log("Script start")` and `console.log("Script end")` are synchronous
 *   statements pushed directly onto the Call Stack, so they run immediately in order.
 * - `setTimeout(..., 0)` registers a callback in the Macrotask (Timers) queue.
 * - `Promise.resolve().then(...)` schedules a reaction in the Microtask queue.
 * - Once the synchronous script finishes and the Call Stack clears, the Event Loop
 *   always drains the Microtask queue completely BEFORE executing the next Macrotask.
 *   Therefore, "Promise callback" executes before "Timeout callback".
 */

console.log("Script start");
setTimeout(() => console.log("Timeout callback"), 0);
Promise.resolve().then(() => console.log("Promise callback"));
console.log("Script end");
