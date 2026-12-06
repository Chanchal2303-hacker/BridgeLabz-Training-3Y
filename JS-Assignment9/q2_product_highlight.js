// Q2 - Product Highlight
// Demonstrates attribute selectors, data attributes, hover details, and class toggling.

$(function () {
  // 4. Apply distinct styling to products with discounts using an attribute selector
  $('.product-card[data-discount="true"]')
    .addClass("discounted-style")
    .css("box-shadow", "0 4px 12px rgba(22, 163, 74, 0.16)");

  // 1 & 5. Click on a product -> highlight background; alert if out of stock via data attribute
  $(".product-card").on("click", function () {
    $(this).toggleClass("highlighted");

    // Check data-stock attribute for out-of-stock products
    if ($(this).data("stock") === "out-of-stock") {
      const productName = $(this).find("h3").text();
      alert(productName + " is currently out of stock! Check back soon.");
    }
  });

  // 2. Hover over a product -> smoothly show/hide additional product details
  $(".product-card").hover(
    function () {
      $(this).find(".extra-details").stop(true, true).slideDown(180);
    },
    function () {
      $(this).find(".extra-details").stop(true, true).slideUp(180);
    }
  );

  // 3. Clicking a "Favorite" icon/button -> toggles the "selected" class
  $(".fav-btn").on("click", function (event) {
    // Prevent card click event from firing when clicking only the favorite button
    event.stopPropagation();
    $(this).toggleClass("selected");
    $(this).html($(this).hasClass("selected") ? "&#9829; Fav" : "&#9825; Fav");
  });
});
