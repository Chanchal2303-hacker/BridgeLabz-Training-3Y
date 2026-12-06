// Q3 - Interactive FAQ
// Demonstrates click, dblclick, hover, focus, blur, and DOM traversal (.closest/.siblings).

$(function () {
  // 1. Click on a question -> toggle its corresponding answer visibility
  $(".faq-question").on("click", function () {
    $(this).next(".faq-answer").slideToggle(200);
  });

  // 2. Hover on question -> change question text color
  $(".faq-question").hover(
    function () {
      $(this).css("color", "#2563eb");
    },
    function () {
      $(this).css("color", "");
    }
  );

  // 3. Double-click any question -> collapse all answers
  $(".faq-question").on("dblclick", function () {
    $(".faq-answer").slideUp(200);
  });

  // 4. Focus on answer input -> highlight parent question
  $(".answer-input").on("focus", function () {
    $(this)
      .closest(".faq-item")
      .find(".faq-question")
      .css("background-color", "#fef08a");
  });

  // 5. Blur from input -> reset parent question background color
  $(".answer-input").on("blur", function () {
    $(this)
      .closest(".faq-item")
      .find(".faq-question")
      .css("background-color", "");
  });
});
