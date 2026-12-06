"use strict";

// Q8: Custom Dropdown Using Only JavaScript (No <select> Tag)

const customDropdown = document.getElementById("customDropdown");
const dropdownButton = document.getElementById("dropdownButton");
const dropdownLabel = document.getElementById("dropdownLabel");
const dropdownMenu = document.getElementById("dropdownMenu");
const selectedReadout = document.getElementById("selectedReadout");
const optionItems = Array.from(document.querySelectorAll(".dropdown-option"));

function setDropdownOpen(isOpen) {
  customDropdown.classList.toggle("open", isOpen);
  dropdownButton.setAttribute("aria-expanded", String(isOpen));
}

// Toggle options visibility when clicking the button.
dropdownButton.addEventListener("click", () => {
  const currentlyOpen = customDropdown.classList.contains("open");
  setDropdownOpen(!currentlyOpen);
});

// Update button text and close dropdown when an option is clicked.
dropdownMenu.addEventListener("click", (event) => {
  const option = event.target.closest(".dropdown-option");
  if (!option) return;

  const chosenValue = option.dataset.value || option.textContent.trim();
  dropdownLabel.textContent = chosenValue;
  selectedReadout.textContent = chosenValue;

  optionItems.forEach((item) => {
    item.classList.toggle("selected", item === option);
  });

  setDropdownOpen(false);
});

// Close dropdown on outside click using the CAPTURING phase (3rd arg = true).
// Because capturing runs top-down from document before reaching any child element,
// an outside click is caught immediately even if another element calls stopPropagation().
document.addEventListener(
  "click",
  (event) => {
    if (customDropdown.classList.contains("open") && !customDropdown.contains(event.target)) {
      setDropdownOpen(false);
    }
  },
  true
);
