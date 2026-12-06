"use strict";

// Q5: Image Gallery with Modal Preview

const galleryGrid = document.getElementById("galleryGrid");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const closeModalBtn = document.getElementById("closeModalBtn");

function openModal(src, altText) {
  modalImage.src = src;
  modalImage.alt = altText;
  modalCaption.textContent = altText;
  modalOverlay.classList.add("open");
  modalOverlay.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalOverlay.classList.remove("open");
  modalOverlay.setAttribute("aria-hidden", "true");
}

// Open modal when any gallery image is clicked.
galleryGrid.addEventListener("click", (event) => {
  const clickedImage = event.target.closest("img");
  if (!clickedImage) return;

  openModal(clickedImage.src, clickedImage.alt);
});

// Prevent clicks inside the modal content box from bubbling up to modalOverlay.
modalContent.addEventListener("click", (event) => {
  event.stopPropagation();
});

// Clicking outside the modal content (on the overlay backdrop) closes the modal.
modalOverlay.addEventListener("click", () => {
  closeModal();
});

closeModalBtn.addEventListener("click", () => {
  closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalOverlay.classList.contains("open")) {
    closeModal();
  }
});
