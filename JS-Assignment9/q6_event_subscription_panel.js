// Q6 - Event Subscription Panel
// Demonstrates .on(), .off(), dynamic element creation, and DOM insertion for success feedback.

$(function () {
  // 5. Helper to dynamically insert a temporary success message into the DOM
  function showSuccessMessage(message) {
    const $toast = $('<div class="toast"></div>').text(message);
    $("#feedbackArea").empty().append($toast);
  }

  // Helper to attach .on() click handlers to a subscription item
  function bindTopicEvents($item) {
    $item.find(".toggle-sub-btn").on("click.subscription", function () {
      const $btn = $(this);
      const $row = $btn.closest(".topic-item");
      const title = $row.find(".topic-title").text();

      $row.toggleClass("subscribed");
      if ($row.hasClass("subscribed")) {
        $btn.removeClass("secondary").text("Subscribed");
        showSuccessMessage('Subscribed to "' + title + '".');
      } else {
        $btn.addClass("secondary").text("Subscribe");
        showSuccessMessage('Unsubscribed from "' + title + '".');
      }
    });

    // 4. Remove specific subscription -> detach .off() events before removing from DOM
    $item.find(".remove-sub-btn").on("click.subscription", function () {
      const $row = $(this).closest(".topic-item");
      const title = $row.find(".topic-title").text();

      // Explicitly detach attached event listeners using .off()
      $row.find(".toggle-sub-btn, .remove-sub-btn").off(".subscription");
      $row.fadeOut(200, function () {
        $(this).remove();
      });
      showSuccessMessage('Removed "' + title + '" and detached its click events.');
    });
  }

  // Bind events to initial 5 subscription topics
  $("#topicList .topic-item").each(function () {
    bindTopicEvents($(this));
  });

  // 1. Subscribe -> enable notifications globally
  $("#subscribeAllBtn").on("click", function () {
    $("#notificationStatus")
      .removeClass("disabled")
      .text("Notifications: Enabled");
    $("#topicList .topic-item").addClass("subscribed");
    $("#topicList .toggle-sub-btn").removeClass("secondary").text("Subscribed");
    showSuccessMessage("Notifications enabled and subscribed to all listed topics!");
  });

  // 2. Unsubscribe -> disable notifications globally
  $("#unsubscribeAllBtn").on("click", function () {
    $("#notificationStatus")
      .addClass("disabled")
      .text("Notifications: Disabled");
    $("#topicList .topic-item").removeClass("subscribed");
    $("#topicList .toggle-sub-btn").addClass("secondary").text("Subscribe");
    showSuccessMessage("Notifications disabled and unsubscribed from all topics.");
  });

  // 3. Dynamically add new subscription topics and attach .on() click events
  $("#addTopicBtn").on("click", function () {
    const topicName = $("#newTopicInput").val().trim();
    if (!topicName) {
      showSuccessMessage("Please enter a topic name before adding.");
      return;
    }

    const $newItem = $(`
      <li class="topic-item subscribed">
        <span class="topic-title"></span>
        <div class="topic-actions">
          <button type="button" class="toggle-sub-btn">Subscribed</button>
          <button type="button" class="remove-sub-btn danger">Remove</button>
        </div>
      </li>
    `);
    $newItem.find(".topic-title").text(topicName);

    $("#topicList").append($newItem);
    bindTopicEvents($newItem);
    $("#newTopicInput").val("");
    showSuccessMessage('Added new topic "' + topicName + '" with active .on() events!');
  });
});
