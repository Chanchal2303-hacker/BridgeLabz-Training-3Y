// Q1 - Welcome Page Greeting
// Demonstrates jQuery document ready, text manipulation, visibility toggling, and click events.

$(function () {
  // Pool of at least 5 motivational quotes for the "Change Greeting" button
  const motivationalQuotes = [
    "Keep pushing forward — every line of code builds mastery.",
    "Small consistent progress each day leads to extraordinary results.",
    "Debugging is just problem-solving in disguise. You've got this!",
    "Write clean code today that your future self will thank you for.",
    "Great developers are built one solved challenge at a time."
  ];

  let quoteIndex = 0;

  // 1. Determine time-of-day greeting on page load
  function getTimeBasedGreeting() {
    const currentHour = new Date().getHours();
    if (currentHour < 12) {
      return "Good Morning, Visitor! Ready to start a productive day?";
    } else if (currentHour < 17) {
      return "Good Afternoon, Visitor! Hope your day is going great.";
    } else {
      return "Good Evening, Visitor! Great time to review and learn.";
    }
  }

  // Set initial personalized greeting in the DOM
  $("#greetingText").text(getTimeBasedGreeting());

  // 2. "Change Greeting" button -> cycles through motivational quotes
  $("#changeGreetingBtn").on("click", function () {
    $("#greetingText").text(motivationalQuotes[quoteIndex]);
    quoteIndex = (quoteIndex + 1) % motivationalQuotes.length;
  });

  // 3. Toggle visibility of the welcome message section using .toggle()
  $("#toggleWelcomeBtn").on("click", function () {
    $("#welcomeMessage").toggle(250);
  });

  // 4. Show an alert when the greeting card is clicked
  $("#greetingBox").on("click", function () {
    const activeMessage = $("#greetingText").text();
    alert("Greeting Alert:\n" + activeMessage);
  });
});
