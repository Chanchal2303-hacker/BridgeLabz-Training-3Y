// Q4 - Special Offer Banner
// Demonstrates jQuery hide/show, slideUp/slideDown, fadeIn/fadeOut, and timed banner rotation.

$(function () {
  // 1. "Hide" buttons -> hide specific banners
  $("#hideSpecificBtn").on("click", function () {
    $("#banner-1, #banner-3").hide(250);
  });

  $(".hide-single-btn").on("click", function () {
    $(this).closest(".offer-banner").hide(200);
  });

  // 2. "Show" button -> show all hidden banners
  $("#showAllBtn").on("click", function () {
    $(".offer-banner").show(250);
  });

  // 3. "Slide Up/Down" buttons -> slide toggle banners
  $("#slideUpBtn").on("click", function () {
    $(".offer-banner").slideUp(300);
  });

  $("#slideDownBtn").on("click", function () {
    $(".offer-banner").slideDown(300);
  });

  // 4. "Fade In/Fade Out" -> show/hide banners gradually
  $("#fadeOutBtn").on("click", function () {
    $(".offer-banner").fadeOut(450);
  });

  $("#fadeInBtn").on("click", function () {
    $(".offer-banner").fadeIn(450);
  });

  // 5. Automatically rotate through spotlight banners every 5 seconds using .fadeIn() / .fadeOut()
  const $slides = $("#rotatorStage .rotator-slide");
  let currentIndex = 0;

  setInterval(function () {
    const $current = $slides.eq(currentIndex);
    currentIndex = (currentIndex + 1) % $slides.length;
    const $next = $slides.eq(currentIndex);

    $current.fadeOut(400, function () {
      $next.fadeIn(400);
    });
  }, 5000);
});
