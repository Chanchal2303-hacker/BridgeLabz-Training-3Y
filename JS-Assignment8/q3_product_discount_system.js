"use strict";

// Q3. Product Discount System
// Constructor function + prototype method demonstrating abstraction.

/**
 * Constructor function representing a store product.
 * @param {string} name
 * @param {number} price
 */
function Product(name, price) {
  if (!name || typeof price !== "number" || price < 0) {
    throw new Error("Provide a valid product name and non-negative price.");
  }
  this.name = name;
  this.price = price;
}

// Shared prototype method abstracting discount validation and pricing math.
Product.prototype.applyDiscount = function (percent) {
  if (typeof percent !== "number" || Number.isNaN(percent) || percent < 0 || percent > 100) {
    throw new Error(`Invalid discount percentage: ${percent}. Must be between 0 and 100.`);
  }
  const discountAmount = (this.price * percent) / 100;
  return Number((this.price - discountAmount).toFixed(2));
};

console.log("=== Q3: Product Discount System ===");

// Create 3 products and apply different discounts.
const laptop = new Product("Ultrabook Laptop", 65000);
const headphones = new Product("Noise-Canceling Headphones", 8000);
const backpack = new Product("Travel Backpack", 2500);

const catalog = [
  { product: laptop, discountPercent: 15 },
  { product: headphones, discountPercent: 25 },
  { product: backpack, discountPercent: 10 },
];

// Abstraction: callers simply invoke applyDiscount(percent) without knowing or repeating
// the underlying formula (price - price * percent / 100) or boundary checks.
catalog.forEach(({ product, discountPercent }) => {
  const discountedPrice = product.applyDiscount(discountPercent);
  console.log(
    `${product.name}: Original Rs.${product.price} -> ${discountPercent}% off -> New Price: Rs.${discountedPrice}`
  );
});
