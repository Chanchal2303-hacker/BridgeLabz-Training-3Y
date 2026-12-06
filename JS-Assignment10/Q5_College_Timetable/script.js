// Q5 - College Timetable Viewer (Fetch + Dynamic Rendering)
// Endpoint: http://localhost:3005/timetable?day=Monday

(function () {
  const API_URL = "http://localhost:3005/timetable";
  const daySelect = document.getElementById("daySelect");
  const container = document.getElementById("timetableContainer");

  function renderTimetable(classes) {
    container.innerHTML = "";

    if (!Array.isArray(classes) || classes.length === 0) {
      const emptyBox = document.createElement("div");
      emptyBox.className = "empty-state";
      emptyBox.textContent = "No classes today.";
      container.appendChild(emptyBox);
      return;
    }

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    thead.innerHTML = "<tr><th>Subject Name</th><th>Faculty</th><th>Time</th></tr>";

    const tbody = document.createElement("tbody");
    classes.forEach(function (item) {
      const row = document.createElement("tr");

      const subjectTd = document.createElement("td");
      subjectTd.textContent = item.subject;

      const facultyTd = document.createElement("td");
      facultyTd.textContent = item.faculty;

      const timeTd = document.createElement("td");
      timeTd.textContent = item.time;

      row.append(subjectTd, facultyTd, timeTd);
      tbody.appendChild(row);
    });

    table.append(thead, tbody);
    container.appendChild(table);
  }

  function loadTimetableForDay(day) {
    container.innerHTML = "<p>Loading schedule...</p>";

    fetch(API_URL + "?day=" + encodeURIComponent(day))
      .then(function (response) {
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        renderTimetable(data);
      })
      .catch(function () {
        container.innerHTML =
          '<div class="error-state">Unable to fetch timetable from http://localhost:3005/timetable.</div>';
      });
  }

  daySelect.addEventListener("change", function () {
    loadTimetableForDay(daySelect.value);
  });

  // Load initial day's timetable
  loadTimetableForDay(daySelect.value);
})();
