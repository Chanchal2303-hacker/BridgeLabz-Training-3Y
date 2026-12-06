"use strict";

// Q1. Student Result Processing (reduce + Classes)
// Demonstrates ES6 class syntax, array.reduce() for aggregation, and grade mapping.

class Student {
  /**
   * @param {string} name
   * @param {number[]} marks
   */
  constructor(name, marks) {
    if (!name || typeof name !== "string") {
      throw new Error("Student name must be a non-empty string.");
    }
    if (!Array.isArray(marks) || marks.length === 0) {
      throw new Error("Marks must be a non-empty array of numbers.");
    }
    this.name = name;
    this.marks = marks;
  }

  // Computes arithmetic mean of marks using reduce().
  calculateAverage() {
    const total = this.marks.reduce((sum, score) => sum + score, 0);
    return Number((total / this.marks.length).toFixed(2));
  }

  // Returns grade A / B / C / F based on the calculated average.
  getGrade() {
    const average = this.calculateAverage();
    if (average >= 85) return "A";
    if (average >= 70) return "B";
    if (average >= 50) return "C";
    return "F";
  }

  getSummary() {
    const average = this.calculateAverage();
    const grade = this.getGrade();
    return `${this.name} | Marks: [${this.marks.join(", ")}] | Avg: ${average} | Grade: ${grade}`;
  }
}

// Test the class for 3 students.
const students = [
  new Student("Aarav", [92, 88, 95, 84, 90]),
  new Student("Meera", [74, 68, 79, 72, 75]),
  new Student("Kabir", [42, 38, 51, 45, 40]),
];

console.log("=== Q1: Student Result Processing ===");
students.forEach((student) => {
  console.log(student.getSummary());
});
