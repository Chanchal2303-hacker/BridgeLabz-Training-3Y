// Q4 - Multi-API Dashboard (Fetch + Promise.all)
// Endpoints: http://localhost:3004/users, /orders, /products

(function () {
  const BASE_URL = "http://localhost:3004";
  const warningBanner = document.getElementById("warningBanner");
  const refreshBtn = document.getElementById("refreshBtn");

  const metrics = {
    users: document.getElementById("usersMetric"),
    orders: document.getElementById("ordersMetric"),
    products: document.getElementById("productsMetric")
  };

  function showSkeletons() {
    warningBanner.style.display = "none";
    warningBanner.textContent = "";
    Object.values(metrics).forEach(function (el) {
      el.textContent = "";
      el.className = "skeleton";
    });
  }

  function safeFetchResource(endpoint) {
    return fetch(BASE_URL + endpoint)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        return { ok: true, count: Array.isArray(data) ? data.length : 0 };
      })
      .catch(function () {
        return { ok: false, count: "Unavailable" };
      });
  }

  function loadDashboard() {
    showSkeletons();

    // Load all 3 endpoints simultaneously using Fetch + Promise.all
    Promise.all([
      safeFetchResource("/users"),
      safeFetchResource("/orders"),
      safeFetchResource("/products")
    ]).then(function (results) {
      const [usersRes, ordersRes, productsRes] = results;

      metrics.users.className = "kpi-value";
      metrics.users.textContent = usersRes.count;

      metrics.orders.className = "kpi-value";
      metrics.orders.textContent = ordersRes.count;

      metrics.products.className = "kpi-value";
      metrics.products.textContent = productsRes.count;

      if (!usersRes.ok || !ordersRes.ok || !productsRes.ok) {
        warningBanner.textContent = "Some data could not be loaded.";
        warningBanner.style.display = "block";
      }
    });
  }

  refreshBtn.addEventListener("click", loadDashboard);
  loadDashboard();
})();
