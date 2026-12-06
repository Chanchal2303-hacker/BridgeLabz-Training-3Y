"use strict";

// Q4: Theme Switcher Using Attribute Manipulation

const themeButtonsContainer = document.getElementById("themeButtons");
const themeButtons = Array.from(document.querySelectorAll(".theme-btn"));
const themeReadout = document.getElementById("themeReadout");

const THEME_CLASS_MAP = {
  light: "theme-light",
  dark: "theme-dark",
  blue: "theme-blue",
};

// Applies the chosen theme strictly via setAttribute() on <body>.
function applyTheme(themeName) {
  const themeClass = THEME_CLASS_MAP[themeName];
  if (!themeClass) return;

  document.body.setAttribute("class", themeClass);
  document.body.setAttribute("data-theme", themeName);

  // Highlight the active theme button using setAttribute().
  themeButtons.forEach((btn) => {
    const isSelected = btn.getAttribute("data-theme-choice") === themeName;
    btn.setAttribute("class", isSelected ? "theme-btn active-btn" : "theme-btn");
  });

  const savedTheme = document.body.getAttribute("data-theme");
  const savedClass = document.body.getAttribute("class");
  themeReadout.textContent = `data-theme="${savedTheme}" | class="${savedClass}"`;
}

themeButtonsContainer.addEventListener("click", (event) => {
  const button = event.target.closest(".theme-btn");
  if (!button) return;

  const chosenTheme = button.getAttribute("data-theme-choice");
  applyTheme(chosenTheme);
});

// Initialize default theme state.
applyTheme("light");
