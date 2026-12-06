// Q7 - Search Courses
// Demonstrates real-time filtering with .keyup(), .css() highlighting, visibility toggling, and count updates.

$(function () {
  const $courses = $("#courseList .course-card");
  const totalCourses = $courses.length;

  // Store original plain text on each title/meta so repeated highlights stay clean
  $courses.each(function () {
    const $title = $(this).find(".course-title");
    $title.data("original-text", $title.text());
  });

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function filterCourses(rawQuery) {
    const query = rawQuery.trim();
    const lowerQuery = query.toLowerCase();
    let visibleCount = 0;

    $courses.each(function () {
      const $card = $(this);
      const $title = $card.find(".course-title");
      const originalTitle = $title.data("original-text");
      const metaText = $card.find(".course-meta").text();
      const fullText = (originalTitle + " " + metaText).toLowerCase();

      // Restore plain title before applying any new highlight
      $title.text(originalTitle);

      if (!lowerQuery || fullText.includes(lowerQuery)) {
        // 3. Show matching courses
        $card.show();
        visibleCount++;

        // 2. Highlight matched text in the title using .css()
        if (query) {
          const regex = new RegExp("(" + escapeRegex(query) + ")", "gi");
          const highlightedHtml = originalTitle.replace(
            regex,
            '<span class="matched-text">$1</span>'
          );
          $title.html(highlightedHtml);
          $title.find(".matched-text").css({
            "background-color": "#fde047",
            "color": "#1e293b",
            "padding": "0 3px",
            "border-radius": "4px",
            "font-weight": "700"
          });
        }
      } else {
        // 3. Hide courses not matching search
        $card.hide();
      }
    });

    // 4. Show count of matched courses dynamically
    $("#matchCount").text(
      "Showing " + visibleCount + " of " + totalCourses + " courses"
    );
  }

  // 1. Search input filters courses in real-time using .keyup()
  $("#courseSearchInput").on("keyup", function () {
    filterCourses($(this).val());
  });

  // 5. Clear search -> reset input and show all courses
  $("#clearSearchBtn").on("click", function () {
    $("#courseSearchInput").val("");
    filterCourses("");
  });
});
