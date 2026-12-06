"use strict";

// Q7: Detect Mouse Path & Coordinates Logger

const trackingBox = document.getElementById("trackingBox");
const clientXValue = document.getElementById("clientXValue");
const clientYValue = document.getElementById("clientYValue");
const dotCountEl = document.getElementById("dotCount");
const clearDotsBtn = document.getElementById("clearDotsBtn");

let dotCount = 0;

// Track live viewport coordinates (clientX, clientY) while moving inside the 400x400 box.
trackingBox.addEventListener("mousemove", (event) => {
  clientXValue.textContent = event.clientX;
  clientYValue.textContent = event.clientY;
});

trackingBox.addEventListener("mouseleave", () => {
  clientXValue.textContent = "--";
  clientYValue.textContent = "--";
});

// Drop a red dot at the exact double-click position inside the box.
trackingBox.addEventListener("dblclick", (event) => {
  const boxRect = trackingBox.getBoundingClientRect();
  const xInsideBox = event.clientX - boxRect.left;
  const yInsideBox = event.clientY - boxRect.top;

  const dot = document.createElement("span");
  dot.className = "red-dot";
  dot.style.left = `${xInsideBox}px`;
  dot.style.top = `${yInsideBox}px`;
  dot.title = `clientX: ${event.clientX}, clientY: ${event.clientY}`;

  trackingBox.appendChild(dot);
  dotCount += 1;
  dotCountEl.textContent = String(dotCount);
});

clearDotsBtn.addEventListener("click", () => {
  trackingBox.innerHTML = "";
  dotCount = 0;
  dotCountEl.textContent = "0";
});
