// Q6 - User Registration With Duplicate Check (Axios + GET + POST)
// Endpoint: http://localhost:3006/users

(function () {
  const API_URL = "http://localhost:3006/users";
  const form = document.getElementById("registrationForm");
  const feedback = document.getElementById("feedbackMessage");

  function showMessage(message, type) {
    feedback.textContent = message;
    feedback.className = type;
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim().toLowerCase();
    const password = document.getElementById("passwordInput").value;

    if (!name || !email || !password) {
      showMessage("Please fill out all fields.", "error");
      return;
    }

    try {
      // 1. Check if email already exists using GET /users?email=abc@gmail.com
      const checkResponse = await axios.get(API_URL, {
        params: { email: email }
      });

      if (Array.isArray(checkResponse.data) && checkResponse.data.length > 0) {
        showMessage("Email already registered.", "error");
        return;
      }

      // 2. Otherwise submit new user using Axios POST
      const createResponse = await axios.post(API_URL, {
        name: name,
        email: email,
        password: password
      });

      showMessage(
        "Registration successful! User ID: " + createResponse.data.id,
        "success"
      );
      form.reset();
    } catch (error) {
      showMessage(
        "Failed to connect to JSON Server at http://localhost:3006/users.",
        "error"
      );
    }
  });
})();
