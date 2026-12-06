"use strict";

/**
 * Assignment 6 - Q3: Bug Tracker: Callback to Promise Migration
 *
 * Migrates legacy callback-based fetchBugs(callback) into Promise-based getBugs(),
 * displays bugs with console.table(), and simulates random API failure handled by .catch().
 */

// Legacy callback-based function (kept for reference)
function fetchBugs(callback) {
  setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
}

/**
 * Modern Promise-based replacement for fetchBugs().
 * @returns {Promise<Array<{ id: number, title: string, severity: string }>>}
 */
function getBugs() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random API failure using a boolean (~30% failure chance)
      const isApiFailure = Math.random() < 0.3;

      if (isApiFailure) {
        reject(new Error("Bug Tracker API failed to respond."));
        return;
      }

      const bugs = [
        { id: 1, title: "UI glitch", severity: "Medium" },
        { id: 2, title: "API timeout", severity: "High" },
        { id: 3, title: "Login failure", severity: "Critical" },
      ];
      resolve(bugs);
    }, 1000);
  });
}

console.log("Fetching bug report from server...");

getBugs()
  .then((bugs) => {
    console.log("Bugs fetched successfully:");
    console.table(bugs);
  })
  .catch((error) => {
    console.error(`Error fetching bugs: ${error.message}`);
  });
