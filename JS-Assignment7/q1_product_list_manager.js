"use strict";

// Q1: Dynamic Product List Manager (Add, Edit, Delete – Using Event Delegation)

const addProductForm = document.getElementById("addProductForm");
const productInput = document.getElementById("productInput");
const productList = document.getElementById("productList");
const emptyState = document.getElementById("emptyState");
const statusNote = document.getElementById("statusNote");

// Tracks the <li> currently in inline-edit mode (null when none is active).
let activeEditItem = null;

function updateEmptyState() {
  const hasItems = productList.children.length > 0;
  emptyState.style.display = hasItems ? "none" : "block";
}

function setStatus(message) {
  statusNote.textContent = message;
}

// Creates a new <li> element representing a product row.
function createProductElement(productName) {
  const li = document.createElement("li");
  li.className = "product-item";

  const nameSpan = document.createElement("span");
  nameSpan.className = "product-name";
  nameSpan.textContent = productName;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "btn-edit";
  editBtn.dataset.action = "edit";
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-delete";
  deleteBtn.dataset.action = "delete";
  deleteBtn.textContent = "Delete";

  actionsDiv.append(editBtn, deleteBtn);
  li.append(nameSpan, actionsDiv);
  return li;
}

// Saves the active inline edit and restores normal display mode.
function saveInlineEdit(li) {
  if (!li || !li.classList.contains("editing")) return;

  const editInput = li.querySelector(".edit-input");
  const editBtn = li.querySelector('[data-action="edit"]');
  const originalName = li.dataset.originalName || "";
  const trimmedValue = editInput ? editInput.value.trim() : "";

  // Revert to original name if the user clears the input completely.
  const finalName = trimmedValue || originalName;

  const nameSpan = document.createElement("span");
  nameSpan.className = "product-name";
  nameSpan.textContent = finalName;

  if (editInput) {
    editInput.replaceWith(nameSpan);
  }
  if (editBtn) {
    editBtn.textContent = "Edit";
  }

  li.classList.remove("editing");
  delete li.dataset.originalName;
  activeEditItem = null;

  setStatus(
    trimmedValue
      ? `Saved product: "${finalName}".`
      : `Empty name ignored; kept "${finalName}".`
  );
}

// Enters inline edit mode for the given <li>.
function enterInlineEdit(li) {
  // Auto-save any previously open item before editing another.
  if (activeEditItem && activeEditItem !== li) {
    saveInlineEdit(activeEditItem);
  }

  const nameSpan = li.querySelector(".product-name");
  const editBtn = li.querySelector('[data-action="edit"]');
  if (!nameSpan) return;

  const currentName = nameSpan.textContent;
  li.dataset.originalName = currentName;

  const editInput = document.createElement("input");
  editInput.type = "text";
  editInput.className = "edit-input";
  editInput.value = currentName;

  // Support pressing Enter inside the inline input to save immediately.
  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveInlineEdit(li);
    } else if (event.key === "Escape") {
      editInput.value = li.dataset.originalName;
      saveInlineEdit(li);
    }
  });

  nameSpan.replaceWith(editInput);
  if (editBtn) {
    editBtn.textContent = "Save";
  }

  li.classList.add("editing");
  activeEditItem = li;
  editInput.focus();
  editInput.select();
  setStatus(`Editing "${currentName}" — click outside or press Enter to auto-save.`);
}

// Add new product on form submit.
addProductForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const productName = productInput.value.trim();

  if (!productName) {
    setStatus("Please enter a valid product name.");
    productInput.focus();
    return;
  }

  const item = createProductElement(productName);
  productList.appendChild(item);
  productInput.value = "";
  productInput.focus();
  updateEmptyState();
  setStatus(`Added "${productName}".`);
});

// Event delegation on parent <ul> to handle Edit and Delete clicks.
productList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-action]");
  if (!actionButton) return;

  const li = actionButton.closest(".product-item");
  if (!li) return;

  const action = actionButton.dataset.action;

  if (action === "delete") {
    const label =
      li.querySelector(".product-name")?.textContent ||
      li.querySelector(".edit-input")?.value ||
      "Product";
    if (activeEditItem === li) {
      activeEditItem = null;
    }
    li.remove();
    updateEmptyState();
    setStatus(`Deleted "${label}".`);
  } else if (action === "edit") {
    // Stop propagation so the document click listener doesn't treat this click as "outside".
    event.stopPropagation();
    if (li.classList.contains("editing")) {
      saveInlineEdit(li);
    } else {
      enterInlineEdit(li);
    }
  }
});

// Auto-save when clicking anywhere outside the currently edited <li>.
document.addEventListener("click", (event) => {
  if (activeEditItem && !activeEditItem.contains(event.target)) {
    saveInlineEdit(activeEditItem);
  }
});

// Seed initial sample products for quick testing.
["Laptop Stand", "Mechanical Keyboard"].forEach((sample) => {
  productList.appendChild(createProductElement(sample));
});
updateEmptyState();
