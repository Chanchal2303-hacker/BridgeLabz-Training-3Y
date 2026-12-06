"use strict";

/**
 * Assignment 6 - Q8: Order Processing Flow: Async Retry Mechanism
 *
 * Implements submitOrder() (50% failure rate) and processOrder() which
 * retries up to 3 times using a loop + await before throwing an error.
 */

function submitOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const succeeded = Math.random() >= 0.5;
      if (succeeded) {
        resolve("Order confirmed!");
      } else {
        reject(new Error("Gateway timeout"));
      }
    }, 500);
  });
}

/**
 * Attempts to submit an order up to `maxAttempts` times.
 * @param {number} [maxAttempts=3]
 * @returns {Promise<string>}
 */
async function processOrder(maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const confirmation = await submitOrder();
      console.log(`Attempt ${attempt}: Success`);
      return confirmation;
    } catch (_error) {
      console.log(`Attempt ${attempt}: Failed`);
    }
  }

  throw new Error("Order could not be processed");
}

async function runOrderFlow() {
  console.log("Starting order submission (max 3 attempts)...");
  try {
    const result = await processOrder(3);
    console.log(`Final Status: ${result}`);
  } catch (error) {
    console.error(`Final Status: ${error.message}`);
  }
}

runOrderFlow();
