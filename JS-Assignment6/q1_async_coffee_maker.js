"use strict";

/**
 * Assignment 6 - Q1: The Startup Morning: Async Coffee Maker
 *
 * Simulates a 3-step coffee preparation pipeline (boilWater -> brewCoffee -> pourIntoCup)
 * where each step returns a Promise resolving after 1-2 seconds, chained via .then(),
 * with random failure simulation handled by .catch().
 */

function randomDelayMs() {
  return 1000 + Math.floor(Math.random() * 1001); // 1000ms to 2000ms
}

function boilWater() {
  return new Promise((resolve, reject) => {
    const delay = randomDelayMs();
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error("Kettle power failure while boiling water!"));
        return;
      }
      console.log(`Step 1: Water boiled (${delay}ms).`);
      resolve("Hot Water");
    }, delay);
  });
}

function brewCoffee(hotWater) {
  return new Promise((resolve, reject) => {
    const delay = randomDelayMs();
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error("Coffee machine ran out of beans while brewing!"));
        return;
      }
      console.log(`Step 2: Coffee brewed using ${hotWater} (${delay}ms).`);
      resolve("Fresh Brewed Coffee");
    }, delay);
  });
}

function pourIntoCup(brewedCoffee) {
  return new Promise((resolve, reject) => {
    const delay = randomDelayMs();
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject(new Error("Cup slipped while pouring!"));
        return;
      }
      console.log(`Step 3: Poured ${brewedCoffee} into cup (${delay}ms).`);
      resolve("Cup of Coffee");
    }, delay);
  });
}

console.log("Starting morning coffee preparation...");

boilWater()
  .then((water) => brewCoffee(water))
  .then((coffee) => pourIntoCup(coffee))
  .then(() => {
    console.log("Coffee ready for the team!");
  })
  .catch((error) => {
    console.error(`Coffee preparation failed: ${error.message}`);
  });
