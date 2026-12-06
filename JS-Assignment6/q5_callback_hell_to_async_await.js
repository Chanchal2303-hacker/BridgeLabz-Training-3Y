"use strict";

/**
 * Assignment 6 - Q5: Frontend Rush: Avoiding Callback Hell
 *
 * Demonstrates a 5-stage pipeline (design -> build -> test -> deploy -> celebrate)
 * first using nested callbacks ("callback hell"), then refactored using async/await.
 */

const STAGES = ["design", "build", "test", "deploy", "celebrate"];

// ============================================================================
// Part 1: Nested Callbacks (Callback Hell)
// ============================================================================
function runStageCallback(stageName, callback) {
  setTimeout(() => {
    console.log(`[Callback] Stage completed: ${stageName}`);
    callback();
  }, 1000);
}

function runCallbackHellPipeline(onComplete) {
  console.log("=== 1. Running Pipeline with Nested Callbacks (Callback Hell) ===");
  runStageCallback("design", () => {
    runStageCallback("build", () => {
      runStageCallback("test", () => {
        runStageCallback("deploy", () => {
          runStageCallback("celebrate", () => {
            console.log("[Callback] All 5 stages completed!");
            if (typeof onComplete === "function") onComplete();
          });
        });
      });
    });
  });
}

// ============================================================================
// Part 2: Refactored Async/Await Flow
// ============================================================================
function runStagePromise(stageName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`[Async/Await] Stage completed: ${stageName}`);
      resolve(stageName);
    }, 1000);
  });
}

async function runAsyncAwaitPipeline() {
  console.log("\n=== 2. Running Pipeline with async/await (Clean Flow) ===");
  for (const stage of STAGES) {
    await runStagePromise(stage);
  }
  console.log("[Async/Await] All 5 stages completed!");
}

/*
 * WHY async/await IMPROVES READABILITY:
 * - Eliminates deep horizontal nesting ("Pyramid of Doom") seen in callback chains.
 * - Reads linearly from top to bottom like synchronous code, making control flow
 *   (loops, conditionals, sequential steps) effortless to follow.
 * - Centralizes error handling using standard `try / catch` blocks instead of
 *   duplicating error checks inside every nested callback.
 */

// Run callback version first, then async/await version so logs stay clean and sequential
runCallbackHellPipeline(() => {
  runAsyncAwaitPipeline().catch((err) => console.error("Pipeline error:", err));
});
