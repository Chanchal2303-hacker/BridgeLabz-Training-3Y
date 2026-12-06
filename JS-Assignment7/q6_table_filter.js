"use strict";

// Q6: Real-Time Table Filter Using input Event

const searchInput = document.getElementById("searchInput");
const studentTableBody = document.getElementById("studentTableBody");
const noResultsMessage = document.getElementById("noResultsMessage");

const studentRows = Array.from(studentTableBody.querySelectorAll("tr"));

function filterStudentTable() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  studentRows.forEach((row) => {
    const rowText = row.textContent.toLowerCase();
    const isMatch = rowText.includes(query);

    row.style.display = isMatch ? "" : "none";
    if (isMatch) {
      visibleCount += 1;
    }
  });

  noResultsMessage.style.display = visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", filterStudentTable);
