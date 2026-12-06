"use strict";

// Q9. Fitness App Analytics
// Uses filter(), reduce(), map() inside a class and throws an error on empty datasets.

class FitnessAnalytics {
  constructor(workoutData) {
    if (!Array.isArray(workoutData) || workoutData.length === 0) {
      throw new Error("Workout dataset cannot be empty.");
    }
    this.workoutData = workoutData;
  }

  // Returns users with steps > 7000 using filter().
  getActiveUsers() {
    return this.workoutData.filter((entry) => entry.steps > 7000);
  }

  // Calculates average calories burned using reduce().
  getAverageCalories() {
    const totalCalories = this.workoutData.reduce((sum, entry) => sum + entry.calories, 0);
    return Number((totalCalories / this.workoutData.length).toFixed(2));
  }

  // Formats per-user workout stats as readable strings using map().
  getUserSummary() {
    return this.workoutData.map(
      (entry) =>
        `User ${entry.user} walked ${entry.steps.toLocaleString("en-US")} steps and burned ${entry.calories} kcal.`
    );
  }
}

const workoutData = [
  { user: "A", steps: 8000, calories: 300 },
  { user: "B", steps: 12000, calories: 500 },
  { user: "C", steps: 4000, calories: 200 },
];

console.log("=== Q9: Fitness App Analytics ===");

try {
  const analytics = new FitnessAnalytics(workoutData);

  console.log("Active Users (steps > 7000):");
  console.log(analytics.getActiveUsers());

  console.log(`\nAverage Calories Burned: ${analytics.getAverageCalories()} kcal`);

  console.log("\nUser Summaries:");
  analytics.getUserSummary().forEach((line) => console.log(" -", line));
} catch (error) {
  console.error("Analytics Error:", error.message);
}

// Verify empty dataset error handling.
try {
  console.log("\nTesting empty dataset...");
  new FitnessAnalytics([]);
} catch (error) {
  console.error("Empty Dataset Error (Expected):", error.message);
}
