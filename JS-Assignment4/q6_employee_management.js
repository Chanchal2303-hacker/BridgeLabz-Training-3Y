"use strict";

/**
 * Assignment 4 - Q6: Employee Management System (Classes + Object Methods)
 *
 * Defines an Employee class with getAnnualSalary() and applyBonus(percent),
 * creates 5 employees, and uses reduce() to compute total annual payout.
 */

class Employee {
  /**
   * @param {number|string} id - Employee ID
   * @param {string} name - Employee full name
   * @param {string} department - Department name
   * @param {number} salary - Monthly salary
   */
  constructor(id, name, department, salary) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary = salary;
  }

  /**
   * Calculates annual salary based on 12 months.
   * @returns {number}
   */
  getAnnualSalary() {
    return this.salary * 12;
  }

  /**
   * Increases monthly salary by the given percentage bonus.
   * @param {number} percent - Bonus percentage (e.g., 10 for 10%)
   * @returns {number} Updated monthly salary
   */
  applyBonus(percent) {
    if (typeof percent !== "number" || percent < 0) {
      throw new Error(`Invalid bonus percentage: ${percent}`);
    }
    this.salary = Number((this.salary * (1 + percent / 100)).toFixed(2));
    return this.salary;
  }
}

// Create 5 Employee objects
const employees = [
  new Employee(1, "Aarav Mehta", "Engineering", 75000),
  new Employee(2, "Neha Verma", "Product", 68000),
  new Employee(3, "Rohan Kapoor", "Design", 55000),
  new Employee(4, "Priya Nair", "QA", 50000),
  new Employee(5, "Vikram Singh", "DevOps", 80000),
];

console.log("=== Employee Annual Salaries (Before Bonus) ===");
employees.forEach((emp) => {
  console.log(
    `[${emp.id}] ${emp.name} (${emp.department}) | Monthly: Rs.${emp.salary} | Annual: Rs.${emp.getAnnualSalary()}`
  );
});

// Apply a 10% bonus to Engineering & DevOps employees
console.log("\n=== Applying 10% Bonus to Engineering & DevOps ===");
employees.forEach((emp) => {
  if (emp.department === "Engineering" || emp.department === "DevOps") {
    emp.applyBonus(10);
    console.log(`${emp.name} new monthly salary: Rs.${emp.salary} | new annual: Rs.${emp.getAnnualSalary()}`);
  }
});

// Use reduce() to calculate total annual payout of the company
const totalAnnualPayout = employees.reduce(
  (total, emp) => total + emp.getAnnualSalary(),
  0
);

console.log(`\nTotal Annual Company Payout: Rs.${totalAnnualPayout.toFixed(2)}`);
