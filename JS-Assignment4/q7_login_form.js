"use strict";

/**
 * Assignment 4 - Q7: Login Form Validation using RegExp
 *
 * Checks:
 * - Username: at least 5 characters
 * - Password: at least 8 characters, includes number, uppercase, lowercase, special char
 * Shows success message or specific error messages.
 */

const USERNAME_MIN_LENGTH_REGEX = /^.{5,}$/;
const PASSWORD_LENGTH_REGEX = /^.{8,}$/;
const HAS_UPPERCASE_REGEX = /[A-Z]/;
const HAS_LOWERCASE_REGEX = /[a-z]/;
const HAS_NUMBER_REGEX = /\d/;
const HAS_SPECIAL_CHAR_REGEX = /[^A-Za-z0-9]/;

/**
 * Validates login credentials and returns specific error messages.
 * @param {string} username
 * @param {string} password
 * @returns {{ valid: boolean, errors: string[], message: string }}
 */
function validateLogin(username, password) {
  const cleanUsername = String(username ?? "").trim();
  const rawPassword = String(password ?? "");
  const errors = [];

  if (!USERNAME_MIN_LENGTH_REGEX.test(cleanUsername)) {
    errors.push("Username must be at least 5 characters long.");
  }

  if (!PASSWORD_LENGTH_REGEX.test(rawPassword)) {
    errors.push("Password must be at least 8 characters long.");
  }
  if (!HAS_UPPERCASE_REGEX.test(rawPassword)) {
    errors.push("Password must include at least one uppercase letter.");
  }
  if (!HAS_LOWERCASE_REGEX.test(rawPassword)) {
    errors.push("Password must include at least one lowercase letter.");
  }
  if (!HAS_NUMBER_REGEX.test(rawPassword)) {
    errors.push("Password must include at least one number.");
  }
  if (!HAS_SPECIAL_CHAR_REGEX.test(rawPassword)) {
    errors.push("Password must include at least one special character.");
  }

  if (errors.length === 0) {
    return {
      valid: true,
      errors: [],
      message: `Login successful! Welcome, ${cleanUsername}.`,
    };
  }

  return {
    valid: false,
    errors,
    message: "Login validation failed.",
  };
}

// Browser DOM wiring
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const resultBox = document.getElementById("loginResult");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      const outcome = validateLogin(username, password);
      if (outcome.valid) {
        resultBox.style.color = "green";
        resultBox.innerHTML = `<p><strong>${outcome.message}</strong></p>`;
      } else {
        resultBox.style.color = "red";
        resultBox.innerHTML = `
          <p><strong>${outcome.message}</strong></p>
          <ul>${outcome.errors.map((err) => `<li>${err}</li>`).join("")}</ul>
        `;
      }
    });
  });
}

// Node.js verification
if (typeof document === "undefined") {
  console.log("=== Login Form Validation (Node.js Test) ===");
  console.log("\nWeak Input:", validateLogin("abc", "weak"));
  console.log("\nMissing Special/Number:", validateLogin("john_doe", "StrongPass"));
  console.log("\nValid Input:", validateLogin("john_doe", "Strong@123"));
}
