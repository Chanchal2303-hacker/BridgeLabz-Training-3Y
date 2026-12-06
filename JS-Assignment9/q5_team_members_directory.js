// Q5 - Team Members Directory
// Demonstrates hierarchical DOM traversal: .next(), .children(), .siblings(), .parent(), and .find().

$(function () {
  // 1. Click a manager -> highlight all direct reports in their team list
  $(".manager").on("click", function () {
    const $directReports = $(this).next(".team-list").find(".employee");
    $directReports.toggleClass("highlight-report");
  });

  // 2. Hover on an employee -> show contact info using .next()
  $(".employee").hover(
    function () {
      $(this).next(".contact-info").stop(true, true).slideDown(150);
    },
    function () {
      $(this).next(".contact-info").stop(true, true).slideUp(150);
    }
  );

  // 3. Click on a department -> change background of all members in that department using .children()
  $(".department").on("click", function (event) {
    // Avoid triggering when clicking buttons/manager directly
    if ($(event.target).closest("button, .manager").length) {
      return;
    }
    $(this).children(".team-list").children(".member-row").children(".employee").toggleClass("dept-active");
  });

  // 4. Select a random employee -> highlight sibling employees using .siblings()
  $("#randomEmployeeBtn").on("click", function () {
    const $allRows = $(".member-row");
    $(".employee").removeClass("highlight-sibling");

    const randomIndex = Math.floor(Math.random() * $allRows.length);
    const $chosenRow = $allRows.eq(randomIndex);

    // Highlight sibling member rows within the same department
    $chosenRow.siblings(".member-row").find(".employee").addClass("highlight-sibling");
    $chosenRow.find(".employee").css("outline", "2px solid #2563eb");
    $allRows.not($chosenRow).find(".employee").css("outline", "none");
  });

  // 5. Collapse/expand team using .parent() and .find()
  $(".toggle-team-btn").on("click", function (event) {
    event.stopPropagation();
    // Traverse up to .dept-header's parent (.department), then find .team-list
    $(this).parent().parent().find(".team-list").slideToggle(220);
  });
});
