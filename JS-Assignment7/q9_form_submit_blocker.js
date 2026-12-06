"use strict";

// Q9: Form Submit Blocker with preventDefault() and Live Errors

const signupForm = document.getElementById("signupForm");
const nameField = document.getElementById("nameField");
const emailField = document.getElementById("emailField");
const passwordField = document.getElementById("passwordField");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");

function setFieldError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  inputEl.classList.toggle("invalid", Boolean(message));
}

function validateName() {
  const value = nameField.value.trim();
  if (!value) {
    setFieldError(nameField, nameError, "Name is required.");
    return false;
  }
  setFieldError(nameField, nameError, "");
  return true;
}

function validateEmail() {
  const value = emailField.value.trim();
  if (!value) {
    setFieldError(emailField, emailError, "Email is required.");
    return false;
  }
  if (!value.includes("@")) {
    setFieldError(emailField, emailError, "Email must contain '@'.");
    return false;
  }
  setFieldError(emailField, emailError, "");
  return true;
}

function validatePassword() {
  const value = passwordField.value;
  if (value.length < 6) {
    setFieldError(passwordField, passwordError, "Password must be at least 6 characters.");
    return false;
  }
  setFieldError(passwordField, passwordError, "");
  return true;
}

// Intercept form submission with preventDefault() and validate all fields.
signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isNameOk = validateName();
  const isEmailOk = validateEmail();
  const isPasswordOk = validatePassword();

  if (isNameOk && isEmailOk && isPasswordOk) {
    successMessage.classList.add("visible");
  } else {
    successMessage.classList.remove("visible");
  }
});

// Live validation: errors clear automatically once the user enters valid input.
nameField.addEventListener("input", () => {
  successMessage.classList.remove("visible");
  if (nameField.value.trim()) {
    setFieldError(nameField, nameError, "");
  }
});

emailField.addEventListener("input", () => {
  successMessage.classList.remove("visible");
  const val = emailField.value.trim();
  if (val && val.includes("@")) {
    setFieldError(emailField, emailError, "");
  }
});

passwordField.addEventListener("input", () => {
  successMessage.classList.remove("visible");
  if (passwordField.value.length >= 6) {
    setFieldError(passwordField, passwordError, "");
  }
});
