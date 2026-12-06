"use strict";

// Q6. E-Commerce Inventory System
// Implements inventory analytics using filter(), sort(), and reduce().

const inventory = [
  { id: 101, name: "Wireless Mouse", category: "Electronics", price: 799, stock: 4 },
  { id: 102, name: "USB-C Hub", category: "Electronics", price: 1499, stock: 18 },
  { id: 103, name: "Cotton T-Shirt", category: "Apparel", price: 599, stock: 3 },
  { id: 104, name: "Denim Jacket", category: "Apparel", price: 2499, stock: 10 },
  { id: 105, name: "Clean Code Book", category: "Books", price: 899, stock: 2 },
  { id: 106, name: "Desk Lamp", category: "Home", price: 1299, stock: 12 },
];

// 1. Returns products whose stock is below the threshold using filter().
function getLowStockProducts(products, threshold = 5) {
  return products.filter((product) => product.stock < threshold);
}

// 2. Returns a new array of products sorted by price without mutating the input array.
function sortProductsByPrice(products, ascending = true) {
  return [...products].sort((a, b) => (ascending ? a.price - b.price : b.price - a.price));
}

// 3. Calculates total monetary value across all inventory items using reduce().
function calculateTotalInventoryValue(products) {
  return products.reduce((total, product) => total + product.price * product.stock, 0);
}

// 4. Groups products into an object keyed by category using reduce().
function groupByCategory(products) {
  return products.reduce((groups, product) => {
    const key = product.category;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(product);
    return groups;
  }, {});
}

console.log("=== Q6: E-Commerce Inventory System ===");
console.log("\n1. Low Stock Products (stock < 5):");
console.table(getLowStockProducts(inventory, 5));

console.log("\n2. Products Sorted by Price (Ascending):");
console.table(sortProductsByPrice(inventory, true));

console.log(
  `\n3. Total Inventory Value: Rs.${calculateTotalInventoryValue(inventory).toLocaleString("en-IN")}`
);

console.log("\n4. Products Grouped by Category:");
const grouped = groupByCategory(inventory);
for (const [category, items] of Object.entries(grouped)) {
  console.log(`  ${category}: ${items.map((item) => item.name).join(", ")}`);
}
