"use strict";

// Q2. Online Food Ordering (map + Error Handling)
// Uses map() to look up item prices, reduce() to sum the total, and try/catch for invalid items.

const menu = [
  { name: "Margherita Pizza", price: 299 },
  { name: "Veg Burger", price: 149 },
  { name: "Pasta Alfredo", price: 249 },
  { name: "Cold Coffee", price: 99 },
  { name: "French Fries", price: 119 },
];

/**
 * Calculates total bill for ordered item names.
 * @param {string[]} orderItems
 * @returns {{ itemPrices: number[], total: number }}
 */
function calculateBill(orderItems) {
  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    throw new Error("Order list cannot be empty.");
  }

  // Map each ordered item name to its menu price; throw if not on the menu.
  const itemPrices = orderItems.map((itemName) => {
    const foundItem = menu.find(
      (menuItem) => menuItem.name.toLowerCase() === String(itemName).trim().toLowerCase()
    );
    if (!foundItem) {
      throw new Error(`Invalid item ordered: "${itemName}" is not available on the menu.`);
    }
    return foundItem.price;
  });

  // Sum all mapped prices using reduce().
  const total = itemPrices.reduce((acc, price) => acc + price, 0);
  return { itemPrices, total };
}

console.log("=== Q2: Online Food Ordering ===");

// Test 1: Valid order
const validOrder = ["Margherita Pizza", "Cold Coffee", "French Fries"];
try {
  const bill = calculateBill(validOrder);
  console.log("Order:", validOrder.join(", "));
  console.log("Item prices:", bill.itemPrices);
  console.log(`Total Bill: Rs.${bill.total}`);
} catch (error) {
  console.error("Order Failed:", error.message);
}

// Test 2: Order containing an invalid menu item
const invalidOrder = ["Veg Burger", "Sushi Platter"];
try {
  const bill = calculateBill(invalidOrder);
  console.log(`Total Bill: Rs.${bill.total}`);
} catch (error) {
  console.error("Order Failed (Expected):", error.message);
}
