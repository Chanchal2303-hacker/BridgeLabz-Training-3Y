"use strict";

/**
 * Assignment 4 - Q5: Movie Ticket Booking (Objects + RegExp)
 *
 * Validates Name (alphabets only), Email (valid format), and Seats (1 to 10 only).
 * Stores validated booking in an object { name, email, seats } and displays ticket details.
 */

const NAME_REGEX = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const SEATS_REGEX = /^(?:[1-9]|10)$/;

/**
 * Validates movie ticket booking input and returns either errors or booking object.
 * @param {string} name
 * @param {string} email
 * @param {string|number} seats
 * @returns {{ valid: boolean, errors: string[], booking: { name: string, email: string, seats: number } | null }}
 */
function createBooking(name, email, seats) {
  const cleanName = String(name ?? "").trim();
  const cleanEmail = String(email ?? "").trim();
  const cleanSeats = String(seats ?? "").trim();
  const errors = [];

  if (!NAME_REGEX.test(cleanName)) {
    errors.push("Name must contain alphabets only.");
  }
  if (!EMAIL_REGEX.test(cleanEmail)) {
    errors.push("Please enter a valid email address.");
  }
  if (!SEATS_REGEX.test(cleanSeats)) {
    errors.push("Seats must be a whole number between 1 and 10.");
  }

  if (errors.length > 0) {
    return { valid: false, errors, booking: null };
  }

  const booking = {
    name: cleanName,
    email: cleanEmail,
    seats: Number(cleanSeats),
  };

  return { valid: true, errors: [], booking };
}

// Browser DOM wiring
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookingForm");
    const errorBox = document.getElementById("bookingErrors");
    const ticketBox = document.getElementById("ticketDetails");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const seats = document.getElementById("seats").value;

      const result = createBooking(name, email, seats);

      if (!result.valid) {
        errorBox.innerHTML = result.errors.map((err) => `<li>${err}</li>`).join("");
        ticketBox.innerHTML = "";
        return;
      }

      errorBox.innerHTML = "";
      const { booking } = result;
      ticketBox.innerHTML = `
        <h3>Ticket Confirmed!</h3>
        <p><strong>Name:</strong> ${booking.name}</p>
        <p><strong>Email:</strong> ${booking.email}</p>
        <p><strong>Seats Booked:</strong> ${booking.seats}</p>
      `;
    });
  });
}

// Node.js verification
if (typeof document === "undefined") {
  console.log("=== Movie Ticket Booking (Node.js Test) ===");

  const failedAttempt = createBooking("John123", "bad-email", "15");
  console.log("\nInvalid Booking Attempt:", failedAttempt);

  const successAttempt = createBooking("Riya Sharma", "riya@cinema.com", "4");
  console.log("\nValid Booking Attempt:", successAttempt);
}
