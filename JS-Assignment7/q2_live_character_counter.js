"use strict";

// Q2: Live Character Counter with Warning Behavior

const MAX_CHARS = 100;
const WARNING_THRESHOLD = 20;

const messageBox = document.getElementById("messageBox");
const charCounter = document.getElementById("charCounter");
const resetBtn = document.getElementById("resetBtn");
const limitNotice = document.getElementById("limitNotice");

// Navigation / editing keys that must still work even when remaining === 0.
const ALLOWED_CONTROL_KEYS = new Set([
  "Backspace",
  "Delete",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "ArrowDown",
  "Home",
  "End",
  "Tab",
  "Escape",
]);

function updateCounterUI() {
  const usedLength = messageBox.value.length;
  const remaining = Math.max(0, MAX_CHARS - usedLength);

  charCounter.textContent = `${remaining} characters remaining`;
  charCounter.classList.remove("warning", "danger");

  if (remaining === 0) {
    charCounter.classList.add("danger");
    limitNotice.textContent = "Character limit reached (0 remaining). Further typing is blocked.";
  } else if (remaining <= WARNING_THRESHOLD) {
    charCounter.classList.add("warning");
    limitNotice.textContent = "";
  } else {
    limitNotice.textContent = "";
  }
}

// Block additional printable keystrokes using preventDefault() when at 0 remaining.
messageBox.addEventListener("keydown", (event) => {
  const hasSelection = messageBox.selectionStart !== messageBox.selectionEnd;
  const isShortcut = event.ctrlKey || event.metaKey || event.altKey;

  if (ALLOWED_CONTROL_KEYS.has(event.key) || isShortcut || hasSelection) {
    return;
  }

  const isPrintableOrEnter = event.key.length === 1 || event.key === "Enter";
  if (messageBox.value.length >= MAX_CHARS && isPrintableOrEnter) {
    event.preventDefault();
    updateCounterUI();
  }
});

// Handle paste / drag-drop so total length never exceeds MAX_CHARS.
messageBox.addEventListener("input", () => {
  if (messageBox.value.length > MAX_CHARS) {
    messageBox.value = messageBox.value.slice(0, MAX_CHARS);
  }
  updateCounterUI();
});

// Reset button clears textarea and restores default counter state.
resetBtn.addEventListener("click", () => {
  messageBox.value = "";
  updateCounterUI();
  messageBox.focus();
});

updateCounterUI();
