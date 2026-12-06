"use strict";

/**
 * Assignment 6 - Q7: The Lazy Loader: Promise Combinator Practice
 *
 * Loads profile (2000ms), posts (1500ms), and messages (1000ms) concurrently
 * using Promise.allSettled(), randomly rejects one module, prints each module's
 * outcome, and measures total elapsed time using Date.now().
 */

// Pick one module index (0, 1, or 2) at random to simulate a failure
const failingModuleIndex = Math.floor(Math.random() * 3);

function loadProfile() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (failingModuleIndex === 0) {
        reject(new Error("Profile service unavailable"));
        return;
      }
      resolve("Profile Loaded");
    }, 2000);
  });
}

function loadPosts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (failingModuleIndex === 1) {
        reject(new Error("Posts feed failed to load"));
        return;
      }
      resolve("Posts Loaded");
    }, 1500);
  });
}

function loadMessages() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (failingModuleIndex === 2) {
        reject(new Error("Messages inbox timed out"));
        return;
      }
      resolve("Messages Loaded");
    }, 1000);
  });
}

async function loadDashboard() {
  const modules = ["Profile", "Posts", "Messages"];
  const startTime = Date.now();

  console.log("Loading dashboard modules concurrently...");

  const results = await Promise.allSettled([
    loadProfile(),
    loadPosts(),
    loadMessages(),
  ]);

  const elapsedMs = Date.now() - startTime;

  console.log("\n=== Dashboard Module Results ===");
  results.forEach((result, index) => {
    const moduleName = modules[index];
    if (result.status === "fulfilled") {
      console.log(`[SUCCESS] ${moduleName}: ${result.value}`);
    } else {
      console.log(`[FAILED]  ${moduleName}: ${result.reason.message}`);
    }
  });

  console.log(`\nTotal time taken: ${elapsedMs}ms (approx. ${(elapsedMs / 1000).toFixed(2)}s)`);
}

loadDashboard();
