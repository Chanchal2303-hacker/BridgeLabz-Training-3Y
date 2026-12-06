"use strict";

/**
 * Assignment 4 - Q2: Student Form Validator (Forms + RegExp)
 *
 * Pure validation logic runs in both Node.js and browser environments.
 * DOM interaction is guarded by `typeof document !== "undefined"`.
 */

const VALIDATION_RULES = {
  name: {
    // Only alphabets (spaces allowed between words)
    regex: /^[A-Za-z]+(?:\s[A-Za-z]+)*$/,
    error: "Name must contain only alphabets.",
  },
  email: {
    // Standard email format: example@domain.com
    regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    error: "Enter a valid email (e.g., example@domain.com).",
  },
  phone: {
    // Exactly 10 digits
    regex: /^\d{10}$/,
    error: "Phone number must be exactly 10 digits.",
  },
  password: {
    // Must contain at least 1 uppercase letter, 1 digit, and 1 special character
    regex: /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
    error: "Password must contain 1 uppercase, 1 number, and 1 special character.",
  },
};

/**
 * Validates a single field by name and value.
 * @param {"name"|"email"|"phone"|"password"} fieldName
 * @param {string} value
 * @returns {{ valid: boolean, message: string }}
 */
function validateField(fieldName, value) {
  const rule = VALIDATION_RULES[fieldName];
  if (!rule) {
    throw new Error(`Unknown field: ${fieldName}`);
  }
  const normalized = fieldName === "password" ? String(value ?? "") : String(value ?? "").trim();
  const valid = rule.regex.test(normalized);
  return {
    valid,
    message: valid ? "Valid" : rule.error,
  };
}

/**
 * Validates the entire student registration payload.
 * @param {{ name: string, email: string, phone: string, password: string }} data
 * @returns {{ isFormValid: boolean, results: Record<string, { valid: boolean, message: string }> }}
 */
function validateStudentForm(data) {
  const results = {};
  let isFormValid = true;

  for (const field of Object.keys(VALIDATION_RULES)) {
    const res = validateField(field, data[field]);
    results[field] = res;
    if (!res.valid) {
      isFormValid = false;
    }
  }

  return { isFormValid, results };
}

// Browser DOM wiring (skipped in Node.js)
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("studentForm");
    const statusBox = document.getElementById("formStatus");
    const fields = ["name", "email", "phone", "password"];

    const updateFieldUI = (fieldName) => {
      const input = document.getElementById(fieldName);
      const errorEl = document.getElementById(`${fieldName}Error`);
      const { valid, message } = validateField(fieldName, input.value);

      input.style.borderColor = valid ? "green" : "red";
      input.style.borderWidth = "2px";
      errorEl.textContent = valid ? "" : message;
      errorEl.style.color = valid ? "green" : "red";
      return valid;
    };

    fields.forEach((fieldName) => {
      const input = document.getElementById(fieldName);
      input.addEventListener("input", () => updateFieldUI(fieldName));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let allValid = true;

      fields.forEach((fieldName) => {
        if (!updateFieldUI(fieldName)) {
          allValid = false;
        }
      });

      if (allValid) {
        statusBox.textContent = "Registration successful! All fields are valid.";
        statusBox.style.color = "green";
      } else {
        statusBox.textContent = "Please fix the highlighted errors.";
        statusBox.style.color = "red";
      }
    });
  });
}

// Node.js self-test
if (typeof document === "undefined") {
  console.log("=== Student Form Validator (Node.js Test) ===");

  const invalidSample = {
    name: "Alice123",
    email: "alice@invalid",
    phone: "98765",
    password: "password",
  };
  console.log("\nInvalid Sample:", validateStudentForm(invalidSample));

  const validSample = {
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    phone: "9876543210",
    password: "Secure@123",
  };
  console.log("\nValid Sample:", validateStudentForm(validSample));
}
