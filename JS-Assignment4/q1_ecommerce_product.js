"use strict";

/**
 * Assignment 4 - Q1: E-Commerce Product Manager (Classes + Objects)
 *
 * Demonstrates ES6 classes, instance methods, array storage,
 * discount calculation, and filtering products by price.
 */

class Product {
  /**
   * @param {number|string} id - Unique product identifier
   * @param {string} name - Product display name
   * @param {number} price - Original price in INR
   * @param {string} category - Product category
   */
  constructor(id, name, price, category) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
  }

  /**
   * Applies a percentage discount to the product's price.
   * @param {number} percent - Discount percentage (0 to 100)
   * @returns {number} Updated price after discount
   */
  applyDiscount(percent) {
    if (typeof percent !== "number" || percent < 0 || percent > 100) {
      throw new Error(`Invalid discount percentage: ${percent}`);
    }
    const discountAmount = (this.price * percent) / 100;
    this.price = Number((this.price - discountAmount).toFixed(2));
    return this.price;
  }

  /**
   * Returns a formatted summary string of the product.
   * @returns {string}
   */
  displayDetails() {
    return `[ID: ${this.id}] ${this.name} | Category: ${this.category} | Price: Rs.${this.price.toFixed(2)}`;
  }
}

// Create multiple Product objects and store them in an array
const products = [
  new Product(101, "Mechanical Keyboard", 3499, "Electronics"),
  new Product(102, "Wireless Mouse", 899, "Electronics"),
  new Product(103, "Ergonomic Chair", 7500, "Furniture"),
  new Product(104, "USB-C Cable", 499, "Accessories"),
  new Product(105, "27-inch Monitor", 14500, "Electronics"),
];

console.log("=== All Products (Initial) ===");
products.forEach((product) => console.log(product.displayDetails()));

// Apply a 10% discount to Mechanical Keyboard and 20% to Ergonomic Chair
console.log("\n=== Applying Discounts ===");
products[0].applyDiscount(10);
console.log(`After 10% discount -> ${products[0].displayDetails()}`);

products[2].applyDiscount(20);
console.log(`After 20% discount -> ${products[2].displayDetails()}`);

// Filter and display products with price > 1000
const premiumProducts = products.filter((product) => product.price > 1000);

console.log("\n=== Products with Price > 1000 ===");
premiumProducts.forEach((product) => console.log(product.displayDetails()));
