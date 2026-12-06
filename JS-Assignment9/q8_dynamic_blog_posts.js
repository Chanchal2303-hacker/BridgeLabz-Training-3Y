// Q8 - Dynamic Blog Posts
// Demonstrates .append(), .prepend(), .remove(), .before(), .after(), and dynamic keyword highlighting.

$(function () {
  let postCounter = 6;

  function buildPostElement(title, body, isFeatured) {
    const $post = $('<article class="blog-post"></article>');
    if (isFeatured) {
      $post.addClass("featured-post");
    }
    const $heading = $("<h3></h3>").text(title);
    const $paragraph = $("<p></p>").text(body);
    $post.append($heading, $paragraph);
    return $post;
  }

  // 1. "Add New Post" -> append a new post to the bottom of the list
  $("#addPostBtn").on("click", function () {
    const title = $("#postTitleInput").val().trim() || "New Blog Post #" + postCounter++;
    const body = $("#postBodyInput").val().trim() || "Freshly published article covering modern web tips.";
    $("#postList").append(buildPostElement(title, body, false));
    $("#postTitleInput, #postBodyInput").val("");
  });

  // 2. "Prepend Featured Post" -> add a featured post at the top
  $("#prependPostBtn").on("click", function () {
    const title = $("#postTitleInput").val().trim() || "Featured Spotlight #" + postCounter++;
    const body = $("#postBodyInput").val().trim() || "Editor's pick: essential patterns for clean front-end code.";
    $("#postList").prepend(buildPostElement("[FEATURED] " + title, body, true));
    $("#postTitleInput, #postBodyInput").val("");
  });

  // 3. "Remove Last Post" -> delete the last element in the post list
  $("#removeLastBtn").on("click", function () {
    $("#postList .blog-post").last().remove();
  });

  // 4. Add tags to posts using .before() and .after()
  $("#addTagBeforeBtn").on("click", function () {
    const tagText = $("#tagInput").val().trim() || "#Trending";
    // Insert a tag badge directly before each post's <h3> heading
    $("#postList .blog-post h3").before('<span class="tag-pill">' + $("<div>").text(tagText).html() + "</span>");
  });

  $("#addTagAfterBtn").on("click", function () {
    const tagText = $("#tagInput").val().trim() || "#WebDev";
    // Insert a tag badge directly after each post's <p> summary
    $("#postList .blog-post p").after('<span class="tag-pill">' + $("<div>").text(tagText).html() + "</span>");
  });

  // 5. Highlight posts containing specific keywords dynamically
  $("#keywordInput").on("keyup", function () {
    const keyword = $(this).val().trim().toLowerCase();
    $("#postList .blog-post").each(function () {
      const text = $(this).text().toLowerCase();
      if (keyword && text.includes(keyword)) {
        $(this).addClass("keyword-match");
      } else {
        $(this).removeClass("keyword-match");
      }
    });
  });

  $("#clearHighlightBtn").on("click", function () {
    $("#keywordInput").val("");
    $("#postList .blog-post").removeClass("keyword-match");
  });
});
