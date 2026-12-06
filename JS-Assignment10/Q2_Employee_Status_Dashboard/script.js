// Q2 - Employee Status Dashboard (XMLHttpRequest + PATCH)
// Endpoint: http://localhost:3002/employees

(function () {
  const API_URL = "http://localhost:3002/employees";
  const tableBody = document.getElementById("employeeTableBody");
  const errorBanner = document.getElementById("errorBanner");

  function showError(message) {
    errorBanner.textContent = message;
    errorBanner.style.display = "block";
  }

  function clearError() {
    errorBanner.textContent = "";
    errorBanner.style.display = "none";
  }

  function updateRowUI(row, status) {
    const badge = row.querySelector(".status-badge");
    const button = row.querySelector(".toggle-btn");

    badge.textContent = status;
    badge.className = "status-badge " + (status === "active" ? "status-active" : "status-inactive");
    button.textContent = status === "active" ? "Set Inactive" : "Set Active";
    row.dataset.status = status;
  }

  function sendStatusPatch(employeeId, previousStatus, nextStatus, row) {
    const xhr = new XMLHttpRequest();
    xhr.open("PATCH", API_URL + "/" + encodeURIComponent(employeeId), true);
    xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");

    xhr.onload = function () {
      if (xhr.status < 200 || xhr.status >= 300) {
        // Revert UI if server returns an error status
        updateRowUI(row, previousStatus);
        showError("Failed to update employee #" + employeeId + " (HTTP " + xhr.status + "). Reverted status.");
      }
    };

    xhr.onerror = function () {
      // Revert UI on network failure
      updateRowUI(row, previousStatus);
      showError("Network error while updating employee #" + employeeId + ". Reverted status.");
    };

    xhr.send(JSON.stringify({ status: nextStatus }));
  }

  function renderEmployees(employees) {
    tableBody.innerHTML = "";

    employees.forEach(function (emp) {
      const row = document.createElement("tr");
      row.dataset.id = emp.id;
      row.dataset.status = emp.status;

      const idCell = document.createElement("td");
      idCell.textContent = emp.id;

      const nameCell = document.createElement("td");
      nameCell.textContent = emp.name;

      const statusCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "status-badge";
      statusCell.appendChild(badge);

      const actionCell = document.createElement("td");
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "toggle-btn";
      actionCell.appendChild(toggleBtn);

      row.append(idCell, nameCell, statusCell, actionCell);
      updateRowUI(row, emp.status);

      toggleBtn.addEventListener("click", function () {
        clearError();
        const previousStatus = row.dataset.status;
        const nextStatus = previousStatus === "active" ? "inactive" : "active";

        // Immediately update UI (optimistic update)
        updateRowUI(row, nextStatus);
        sendStatusPatch(emp.id, previousStatus, nextStatus, row);
      });

      tableBody.appendChild(row);
    });
  }

  function fetchEmployees() {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", API_URL, true);

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        const employees = JSON.parse(xhr.responseText);
        renderEmployees(employees);
      } else {
        showError("Could not load employees (HTTP " + xhr.status + ").");
      }
    };

    xhr.onerror = function () {
      showError("Unable to connect to JSON Server at http://localhost:3002/employees.");
    };

    xhr.send();
  }

  fetchEmployees();
})();
