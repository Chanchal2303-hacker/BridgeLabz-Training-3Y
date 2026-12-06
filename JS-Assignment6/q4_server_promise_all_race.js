"use strict";

/**
 * Assignment 6 - Q4: DevOps Delay: Async Timeout Race
 *
 * Runs Server A (2s) and Server B (3s) concurrently using Promise.all() and Promise.race(),
 * with random failure simulation handled by .catch().
 */

function deployToServer(serverName, delayMs) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random deployment failure (~15% chance)
      if (Math.random() < 0.15) {
        reject(new Error(`${serverName} deployment timed out!`));
        return;
      }
      resolve(`${serverName} responded in ${delayMs / 1000}s`);
    }, delayMs);
  });
}

console.log("Initiating concurrent deployments to Server A (2s) and Server B (3s)...");

const serverAPromise = deployToServer("Server A", 2000);
const serverBPromise = deployToServer("Server B", 3000);

// Track whichever server responds first
Promise.race([serverAPromise, serverBPromise])
  .then((fastestResult) => {
    console.log(`Fastest response: ${fastestResult}`);
  })
  .catch((error) => {
    console.error(`Promise.race() error: ${error.message}`);
  });

// Wait for both servers to finish deploying
Promise.all([serverAPromise, serverBPromise])
  .then((results) => {
    console.log("Deployment completed for all servers:", results);
  })
  .catch((error) => {
    console.error(`Promise.all() failed: ${error.message}`);
  });
