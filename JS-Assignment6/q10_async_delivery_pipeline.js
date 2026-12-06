"use strict";

/**
 * Assignment 6 - Q10: The Final Delivery: Async Pipeline Debugger
 *
 * Simulates a 5-step food delivery pipeline:
 * takeOrder -> prepare -> pack -> dispatch -> deliver
 * Each step returns a Promise with a random 1-2s delay and success/failure simulation.
 *
 * ASYNC BEHAVIOR & EVENT LOOP CONTROL FLOW:
 * - Calling an `async` function returns a Promise immediately and starts running
 *   synchronously until the first `await` expression.
 * - When `await stepPromise` is encountered, `runPipeline()` pauses ONLY its own
 *   execution (NOT the main JavaScript thread!) and yields control back to the Event Loop.
 * - While waiting for the `setTimeout` timer (1-2s) to finish in the Macrotask queue,
 *   the Event Loop remains free to handle other tasks.
 * - When the timer fires and calls `resolve()` or `reject()`, the continuation of
 *   `runPipeline()` is scheduled on the Microtask queue.
 * - If a step rejects, control jumps straight to the enclosing `catch` block,
 *   skipping all remaining pipeline steps cleanly.
 */

function createPipelineStep(stepLog, failureRate = 0.1) {
  return () =>
    new Promise((resolve, reject) => {
      const delayMs = 1000 + Math.floor(Math.random() * 1001); // 1000ms - 2000ms
      setTimeout(() => {
        if (Math.random() < failureRate) {
          reject(new Error(`Failure during "${stepLog}"`));
          return;
        }
        console.log(stepLog);
        resolve(stepLog);
      }, delayMs);
    });
}

const takeOrder = createPipelineStep("Step 1: Order taken", 0.08);
const prepare = createPipelineStep("Step 2: Food prepared", 0.08);
const pack = createPipelineStep("Step 3: Package ready", 0.08);
const dispatch = createPipelineStep("Step 4: Out for delivery", 0.08);
const deliver = createPipelineStep("Delivery completed!", 0.08);

async function runPipeline() {
  console.log("Start Pipeline");
  try {
    await takeOrder();
    await prepare();
    await pack();
    await dispatch();
    await deliver();
  } catch (error) {
    console.error(`Pipeline failed! (${error.message})`);
  }
}

runPipeline();
