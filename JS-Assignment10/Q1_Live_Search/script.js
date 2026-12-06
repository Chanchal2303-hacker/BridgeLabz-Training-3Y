// Q1 - Real-Time Live Search (jQuery AJAX)
// Endpoint: http://localhost:3001/products?q=value

$(function () {
  const API_URL = "http://localhost:3001/products";
  let activeRequest = null;

  function renderProducts(products) {
    const $container = $("#resultsContainer");
    $container.empty();

    if (!Array.isArray(products) || products.length === 0) {
      $container.html('<div class="empty-msg">No products found</div>');
      return;
    }

    products.forEach(function (product) {
      const $card = $('<article class="product-card"></article>');
      const $img = $("<img>").attr({
        src: product.image,
        alt: product.name
      });
      const $title = $("<h3></h3>").text(product.name);
      const $price = $('<p class="product-price"></p>').text(
        "$" + Number(product.price).toFixed(2)
      );

      $card.append($img, $title, $price);
      $container.append($card);
    });
  }

  function fetchProducts(query) {
    // Abort previous pending request to keep search results accurate
    if (activeRequest && activeRequest.readyState !== 4) {
      activeRequest.abort();
    }

    $("#loadingIndicator").show();

    activeRequest = $.ajax({
      url: API_URL,
      method: "GET",
      data: query ? { q: query } : {},
      dataType: "json",
      success: function (data) {
        renderProducts(data);
      },
      error: function (_xhr, status) {
        if (status !== "abort") {
          $("#resultsContainer").html(
            '<div class="error-msg">Unable to reach JSON Server at http://localhost:3001/products.</div>'
          );
        }
      },
      complete: function () {
        $("#loadingIndicator").hide();
      }
    });
  }

  // Initial load of all products
  fetchProducts("");

  // Trigger GET /products?q=value as user types
  $("#searchInput").on("input", function () {
    const query = $(this).val().trim();
    fetchProducts(query);
  });
});
