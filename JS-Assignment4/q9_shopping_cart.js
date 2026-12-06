"use strict";

/**
 * Assignment 4 - Q9: Shopping Cart Total (Classes + RegExp for Coupon)
 *
 * Implements a Cart class with item management, subtotal calculation,
 * and coupon validation via RegExp (e.g., SAVE20, DISC10).
 */

// Coupon format: uppercase prefix like SAVE or DISC followed by 1-2 digits (1% to 99%)
const COUPON_REGEX = /^(?:SAVE|DISC)(\d{1,2})$/;

class Cart {
  constructor() {
    this.items = [];
  }

  /**
   * Adds an item with name, price, and quantity to the cart.
   * @param {string} name
   * @param {number} price
   * @param {number} quantity
   */
  addItem(name, price, quantity) {
    if (!name || price < 0 || quantity <= 0) {
      throw new Error("Invalid item details provided.");
    }
    this.items.push({ name, price, quantity });
  }

  /**
   * Calculates total cart cost before any coupon discount.
   * @returns {number}
   */
  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  /**
   * Validates coupon using RegExp and applies corresponding percentage discount.
   * @param {string} couponCode - Coupon such as "SAVE20" or "DISC10"
   * @returns {{ valid: boolean, discountPercent: number, subtotal: number, finalTotal: number, message: string }}
   */
  applyCoupon(couponCode) {
    const subtotal = this.getTotal();
    const normalized = String(couponCode ?? "").trim();
    const match = COUPON_REGEX.exec(normalized);

    if (!match) {
      return {
        valid: false,
        discountPercent: 0,
        subtotal,
        finalTotal: subtotal,
        message: `Invalid coupon "${normalized}". Expected format like SAVE20 or DISC10.`,
      };
    }

    const discountPercent = Number(match[1]);
    if (discountPercent <= 0 || discountPercent >= 100) {
      return {
        valid: false,
        discountPercent: 0,
        subtotal,
        finalTotal: subtotal,
        message: `Coupon discount percentage (${discountPercent}%) must be between 1 and 99.`,
      };
    }

    const discountAmount = (subtotal * discountPercent) / 100;
    const finalTotal = Number((subtotal - discountAmount).toFixed(2));

    return {
      valid: true,
      discountPercent,
      subtotal,
      finalTotal,
      message: `Coupon "${normalized}" applied (${discountPercent}% off).`,
    };
  }
}

// Demonstration
const cart = new Cart();
cart.addItem("Wireless Headphones", 2500, 1);
cart.addItem("Notebook Pack", 150, 3);
cart.addItem("Desk Lamp", 850, 2);

console.log("=== Shopping Cart Items ===");
cart.items.forEach((item) => {
  console.log(`- ${item.name} x${item.quantity} @ Rs.${item.price} = Rs.${item.price * item.quantity}`);
});

console.log(`\nCart Subtotal (getTotal()): Rs.${cart.getTotal().toFixed(2)}`);

// Test invalid and valid coupon codes
const couponsToTest = ["SAVE20", "DISC10", "invalid10", "SAVE0"];
console.log("\n=== Coupon Validation Results ===");
couponsToTest.forEach((code) => {
  const result = cart.applyCoupon(code);
  console.log(`${code} -> ${result.message} | Final Total: Rs.${result.finalTotal.toFixed(2)}`);
});
