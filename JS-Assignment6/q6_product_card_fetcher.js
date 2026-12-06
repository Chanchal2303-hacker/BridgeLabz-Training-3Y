"use strict";

/**
 * Assignment 6 - Q6: E-Commerce Dashboard: Product Card Fetcher
 *
 * Fetches product listings from Fake Store API using async/await + fetch(),
 * logs Title, Price ($ prefix), and Image URL, handles errors via try/catch,
 * and optionally creates HTML product cards when running in a browser DOM.
 */

const PRODUCTS_API_URL = "https://fakestoreapi.com/products";

/**
 * Renders HTML product cards into the DOM when running in a browser.
 * @param {Array<{ title: string, price: number, image: string }>} products
 */
function renderProductCardsInDOM(products) {
  if (typeof document === "undefined") {
    return;
  }

  const container =
    document.getElementById("productContainer") || document.body;

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.title;
    img.width = 120;

    const title = document.createElement("h3");
    title.textContent = product.title;

    const price = document.createElement("p");
    price.textContent = `$${product.price}`;

    card.appendChild(img);
    card.appendChild(title);
    card.appendChild(price);
    container.appendChild(card);
  });
}

/**
 * Fetches and displays product data from Fake Store API.
 */
async function fetchAndDisplayProducts() {
  try {
    const response = await fetch(PRODUCTS_API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const products = await response.json();

    products.forEach((product) => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: $${product.price}`);
      console.log(`Image: ${product.image}\n`);
    });

    if (typeof document !== "undefined") {
      renderProductCardsInDOM(products);
    }
  } catch (_error) {
    console.error("Failed to load products. Please try again.");
    if (typeof document !== "undefined") {
      const container =
        document.getElementById("productContainer") || document.body;
      const errEl = document.createElement("p");
      errEl.textContent = "Failed to load products. Please try again.";
      container.appendChild(errEl);
    }
  }
}

fetchAndDisplayProducts();
