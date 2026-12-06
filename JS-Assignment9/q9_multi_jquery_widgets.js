// Q9 - Multi-JQuery Widgets
// Uses jQuery.noConflict(true) so jQuery 1.12.4 ($jq1) and jQuery 3.7.1 ($jq2) run side-by-side.

// 5. Isolate Version 2 (3.7.1) using jQuery.noConflict(true); Version 1 (1.12.4) was captured as $jq1
var $jq2 = jQuery.noConflict(true);

// ---------- VERSION 1 ($jq1 = 1.12.4): Carousel Slider & Active Widget Highlight ----------
$jq1(function () {
  $jq1("#v1Badge").text("Version 1 ($jq1): jQuery " + $jq1.fn.jquery + " (Carousel + Active Widget)");

  var $slides = $jq1("#carouselTrack .carousel-slide");
  var currentSlide = 0;

  function showSlide(index) {
    $slides.removeClass("active").hide();
    $slides.eq(index).addClass("active").fadeIn(250);
    $jq1("#slideIndicator").text("Slide " + (index + 1) + " of " + $slides.length);
  }

  // 1. Version 1 handles carousel slider rotation (manual + automatic)
  $jq1("#nextSlideBtn").on("click", function () {
    currentSlide = (currentSlide + 1) % $slides.length;
    showSlide(currentSlide);
  });

  $jq1("#prevSlideBtn").on("click", function () {
    currentSlide = (currentSlide - 1 + $slides.length) % $slides.length;
    showSlide(currentSlide);
  });

  setInterval(function () {
    currentSlide = (currentSlide + 1) % $slides.length;
    showSlide(currentSlide);
  }, 4000);

  // 3. Version 1 highlights the active widget on click
  $jq1(".widget-card").on("click", function () {
    $jq1(".widget-card").removeClass("active-widget");
    $jq1(this).addClass("active-widget");
  });
});

// ---------- VERSION 2 ($jq2 = 3.7.1): Modal Popups & Hover Tooltips ----------
$jq2(function () {
  $jq2("#v2Badge").text("Version 2 ($jq2): jQuery " + $jq2.fn.jquery + " (Modal + Tooltips)");

  // 2. Version 2 manages modal popups for notifications
  $jq2("#openModalBtn").on("click", function () {
    $jq2("#notificationModal").css("display", "flex").hide().fadeIn(200);
  });

  $jq2("#closeModalBtn").on("click", function () {
    $jq2("#notificationModal").fadeOut(200);
  });

  $jq2("#notificationModal").on("click", function (event) {
    if (event.target === this) {
      $jq2(this).fadeOut(200);
    }
  });

  // 4. Version 2 attaches tooltips on hover
  $jq2(".widget-card").on("mouseenter", function (event) {
    var tipText = $jq2(this).data("tooltip");
    $jq2("#tooltipBox")
      .text(tipText)
      .css({ top: event.clientY + 14 + "px", left: event.clientX + 14 + "px" })
      .stop(true, true)
      .fadeIn(120);
  });

  $jq2(".widget-card").on("mousemove", function (event) {
    $jq2("#tooltipBox").css({
      top: event.clientY + 14 + "px",
      left: event.clientX + 14 + "px"
    });
  });

  $jq2(".widget-card").on("mouseleave", function () {
    $jq2("#tooltipBox").stop(true, true).fadeOut(120);
  });
});
