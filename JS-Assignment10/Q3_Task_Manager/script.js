// Q3 - Task Manager With Filters (jQuery AJAX + Query Params)
// Endpoint: http://localhost:3003/tasks

$(function () {
  const API_URL = "http://localhost:3003/tasks";

  function buildQueryParams(filterValue) {
    switch (filterValue) {
      case "low":
        return { priority: "Low" };
      case "medium":
        return { priority: "Medium" };
      case "high":
        return { priority: "High" };
      case "completed":
        return { completed: true };
      default:
        return {};
    }
  }

  function renderTasks(tasks) {
    const $list = $("#taskList");
    $list.empty();

    if (!tasks.length) {
      $list.html("<li>No tasks match the selected filter.</li>");
      return;
    }

    tasks.forEach(function (task) {
      const $item = $('<li class="task-item"></li>');
      const $left = $('<div class="task-left"></div>');

      const $checkbox = $('<input type="checkbox" />')
        .prop("checked", Boolean(task.completed))
        .on("change", function () {
          const isCompleted = $(this).is(":checked");
          toggleTaskCompletion(task.id, isCompleted, $(this));
        });

      const $title = $('<span class="task-title"></span>')
        .text(task.title)
        .toggleClass("done", Boolean(task.completed));

      const $badge = $("<span></span>")
        .addClass("priority-pill priority-" + task.priority)
        .text(task.priority);

      $left.append($checkbox, $title);
      $item.append($left, $badge);
      $list.append($item);
    });
  }

  function loadTasks(filterValue) {
    $("#statusNotice").text("");
    $.ajax({
      url: API_URL,
      method: "GET",
      data: buildQueryParams(filterValue),
      dataType: "json",
      success: function (tasks) {
        renderTasks(tasks);
      },
      error: function () {
        $("#statusNotice").text(
          "Unable to load tasks from http://localhost:3003/tasks."
        );
      }
    });
  }

  function toggleTaskCompletion(taskId, newCompleted, $checkbox) {
    const $title = $checkbox.siblings(".task-title");
    $title.toggleClass("done", newCompleted);

    $.ajax({
      url: API_URL + "/" + encodeURIComponent(taskId),
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: newCompleted }),
      error: function () {
        // Revert UI if PATCH fails
        $checkbox.prop("checked", !newCompleted);
        $title.toggleClass("done", !newCompleted);
        $("#statusNotice").text("Failed to update task #" + taskId + ".");
      }
    });
  }

  $("#filterSelect").on("change", function () {
    loadTasks($(this).val());
  });

  // Initial load
  loadTasks("all");
});
