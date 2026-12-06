"use strict";

// Q3: Multi-Step Form with Next/Back & Validation

const multiStepForm = document.getElementById("multiStepForm");
const stepPanels = Array.from(document.querySelectorAll(".step-panel"));
const stepBadges = Array.from(document.querySelectorAll(".step-badge"));
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const summaryBox = document.getElementById("summaryBox");
const startOverBtn = document.getElementById("startOverBtn");

const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

const summaryName = document.getElementById("summaryName");
const summaryEmail = document.getElementById("summaryEmail");
const summaryPassword = document.getElementById("summaryPassword");

let currentStep = 0;

// Step-specific validators returning true when valid.
function validateCurrentStep(stepIndex) {
  if (stepIndex === 0) {
    const name = nameInput.value.trim();
    if (name.length < 2) {
      nameError.textContent = "Please enter your name (at least 2 characters).";
      return false;
    }
    nameError.textContent = "";
    return true;
  }

  if (stepIndex === 1) {
    const email = emailInput.value.trim();
    const isValidEmail = email.includes("@") && email.includes(".") && email.indexOf("@") > 0;
    if (!isValidEmail) {
      emailError.textContent = "Please enter a valid email address containing '@' and '.'.";
      return false;
    }
    emailError.textContent = "";
    return true;
  }

  if (stepIndex === 2) {
    const password = passwordInput.value;
    if (password.length < 6) {
      passwordError.textContent = "Password must be at least 6 characters long.";
      return false;
    }
    passwordError.textContent = "";
    return true;
  }

  return false;
}

function renderStep() {
  stepPanels.forEach((panel, idx) => {
    panel.classList.toggle("active", idx === currentStep);
  });

  stepBadges.forEach((badge, idx) => {
    badge.classList.remove("active", "completed");
    if (idx < currentStep) {
      badge.classList.add("completed");
    } else if (idx === currentStep) {
      badge.classList.add("active");
    }
  });

  backBtn.style.visibility = currentStep === 0 ? "hidden" : "visible";
  nextBtn.textContent = currentStep === stepPanels.length - 1 ? "Finish" : "Next";
}

function showSummary() {
  multiStepForm.style.display = "none";
  stepBadges.forEach((badge) => {
    badge.classList.remove("active");
    badge.classList.add("completed");
  });

  summaryName.textContent = nameInput.value.trim();
  summaryEmail.textContent = emailInput.value.trim();
  summaryPassword.textContent = `${"*".repeat(passwordInput.value.length)} (${passwordInput.value.length} chars)`;
  summaryBox.classList.add("active");
}

nextBtn.addEventListener("click", () => {
  if (!validateCurrentStep(currentStep)) return;

  if (currentStep < stepPanels.length - 1) {
    currentStep += 1;
    renderStep();
  } else {
    showSummary();
  }
});

backBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    renderStep();
  }
});

// Clear step errors as the user corrects input.
nameInput.addEventListener("input", () => { nameError.textContent = ""; });
emailInput.addEventListener("input", () => { emailError.textContent = ""; });
passwordInput.addEventListener("input", () => { passwordError.textContent = ""; });

startOverBtn.addEventListener("click", () => {
  multiStepForm.reset();
  multiStepForm.style.display = "block";
  summaryBox.classList.remove("active");
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  currentStep = 0;
  renderStep();
});

renderStep();
