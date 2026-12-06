"use strict";

/**
 * Assignment 4 - Q8: Dynamic Object Updater
 *
 * Maintains a user object: { name: "John", email: "john@mail.com", age: 21 }.
 * Updates the object in real time on form submission and renders updated details in the DOM.
 */

const user = {
  name: "John",
  email: "john@mail.com",
  age: 21,
};

/**
 * Updates the user object properties safely and returns the updated object.
 * @param {{ name?: string, email?: string, age?: number|string }} updates
 * @returns {{ name: string, email: string, age: number }}
 */
function updateUser(updates) {
  if (updates.name !== undefined && String(updates.name).trim() !== "") {
    user.name = String(updates.name).trim();
  }
  if (updates.email !== undefined && String(updates.email).trim() !== "") {
    user.email = String(updates.email).trim();
  }
  if (updates.age !== undefined && updates.age !== "") {
    const parsedAge = Number(updates.age);
    if (!Number.isNaN(parsedAge) && parsedAge > 0) {
      user.age = parsedAge;
    }
  }
  return user;
}

// Browser DOM wiring
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("userForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const ageInput = document.getElementById("age");
    const displayBox = document.getElementById("userDetails");

    const renderUser = () => {
      displayBox.innerHTML = `
        <h3>Current User Object</h3>
        <p><strong>Name:</strong> ${user.name}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>Age:</strong> ${user.age}</p>
        <pre>${JSON.stringify(user, null, 2)}</pre>
      `;
    };

    // Pre-populate form fields with initial user object values
    nameInput.value = user.name;
    emailInput.value = user.email;
    ageInput.value = user.age;
    renderUser();

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      updateUser({
        name: nameInput.value,
        email: emailInput.value,
        age: ageInput.value,
      });
      renderUser();
    });
  });
}

// Node.js verification
if (typeof document === "undefined") {
  console.log("=== Dynamic Object Updater (Node.js Test) ===");
  console.log("Initial user:", { ...user });

  updateUser({ name: "John Doe", email: "john.doe@mail.com", age: 25 });
  console.log("Updated user:", user);
}
