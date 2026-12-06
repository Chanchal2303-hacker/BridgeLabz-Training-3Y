// Q10 - Registration Form Validation
// Validates name, email format & uniqueness, password length, and highlights invalid fields via .css().

$(function () {
  // 5 sample already-registered emails to test uniqueness client-side
  const registeredEmails = [
    "alice@example.com",
    "bob@example.com",
    "charlie@example.com",
    "diana@example.com",
    "evan@example.com"
  ];

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // 5. Helper to dynamically highlight or clear field border using .css()
  function setFieldValidity($input, $errorBox, errorMessage) {
    if (errorMessage) {
      $input.css("border", "2px solid #dc2626");
      $errorBox.text(errorMessage);
      return false;
    } else {
      $input.css("border", "2px solid #16a34a");
      $errorBox.text("");
      return true;
    }
  }

  function validateName() {
    const $input = $("#fullName");
    const value = $input.val().trim();
    return setFieldValidity(
      $input,
      $("#nameError"),
      value === "" ? "Name is required and cannot be empty." : ""
    );
  }

  function validateEmail() {
    const $input = $("#email");
    const value = $input.val().trim().toLowerCase();
    let error = "";

    if (!emailPattern.test(value)) {
      error = "Please enter a valid email address.";
    } else if (registeredEmails.includes(value)) {
      error = "This email is already registered. Please use a different email.";
    }

    return setFieldValidity($input, $("#emailError"), error);
  }

  function validatePassword() {
    const $input = $("#password");
    const value = $input.val();
    return setFieldValidity(
      $input,
      $("#passwordError"),
      value.length < 8 ? "Password must be at least 8 characters long." : ""
    );
  }

  // Real-time validation feedback on input/blur
  $("#fullName").on("input blur", validateName);
  $("#email").on("input blur", validateEmail);
  $("#password").on("input blur", validatePassword);

  $("#registrationForm").on("submit", function (event) {
    event.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    const $status = $("#formStatus");
    if (isNameValid && isEmailValid && isPasswordValid) {
      const newEmail = $("#email").val().trim().toLowerCase();
      registeredEmails.push(newEmail);
      $("#registeredEmailsPreview").append($("<li></li>").text(newEmail));

      $status
        .addClass("success")
        .text("Registration successful! Welcome, " + $("#fullName").val().trim() + ".")
        .show();
      this.reset();
      $("#fullName, #email, #password").css("border", "2px solid #cbd5e1");
    } else {
      $status.removeClass("success").hide();
    }
  });
});
