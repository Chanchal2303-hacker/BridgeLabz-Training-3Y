"use strict";

// Q8. Movie Ticket Booking System
// Demonstrates inheritance (OnlineTicket extends MovieTicket) and prototype chain resolution.

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

// Explicitly attach printTicket() to MovieTicket.prototype.
MovieTicket.prototype.printTicket = function () {
  console.log(
    `[TICKET] Movie: "${this.movieName}" | Seat: ${this.seatNo} | Base Price: Rs.${this.price}`
  );
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

console.log("=== Q8: Movie Ticket Booking System ===");

const onlineTicket1 = new OnlineTicket("Interstellar", "A-12", 350, 45);
const onlineTicket2 = new OnlineTicket("Inception", "C-07", 300, 40);

// Calling MovieTicket.prototype.printTicket() on OnlineTicket instances via the prototype chain.
onlineTicket1.printTicket();
console.log(
  `  Convenience Fee: Rs.${onlineTicket1.convenienceFee} | Total Amount: Rs.${onlineTicket1.getTotalAmount()}`
);

onlineTicket2.printTicket();
console.log(
  `  Convenience Fee: Rs.${onlineTicket2.convenienceFee} | Total Amount: Rs.${onlineTicket2.getTotalAmount()}`
);

// Verify prototype chain relationship.
console.log(
  "\nPrototype chain check -> onlineTicket1 instanceof MovieTicket:",
  onlineTicket1 instanceof MovieTicket
);
console.log(
  "Has own printTicket on OnlineTicket.prototype?",
  Object.prototype.hasOwnProperty.call(OnlineTicket.prototype, "printTicket")
);
console.log(
  "Resolved from MovieTicket.prototype?",
  onlineTicket1.printTicket === MovieTicket.prototype.printTicket
);
