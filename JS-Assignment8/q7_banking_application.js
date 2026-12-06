"use strict";

// Q7. Banking Application
// Demonstrates encapsulation with ES2022 private class field (#balance) and try/catch handling.

class BankAccount {
  #balance;

  constructor(accountHolder, initialBalance = 0) {
    if (typeof initialBalance !== "number" || Number.isNaN(initialBalance) || initialBalance < 0) {
      throw new Error("Initial balance cannot be negative.");
    }
    this.accountHolder = accountHolder;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error(`Invalid deposit amount: ${amount}. Amount must be greater than 0.`);
    }
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error(`Invalid withdrawal amount: ${amount}. Amount must be greater than 0.`);
    }
    if (amount > this.#balance) {
      throw new Error(
        `Insufficient balance: attempted to withdraw Rs.${amount}, available Rs.${this.#balance}.`
      );
    }
    this.#balance -= amount;
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

console.log("=== Q7: Banking Application ===");

const account = new BankAccount("Priya Sharma", 1000);
console.log(`Account opened for ${account.accountHolder}. Balance: Rs.${account.getBalance()}`);

// Valid deposit & withdrawal
try {
  account.deposit(2500);
  console.log(`Deposited Rs.2500. Updated Balance: Rs.${account.getBalance()}`);

  account.withdraw(1200);
  console.log(`Withdrew Rs.1200. Updated Balance: Rs.${account.getBalance()}`);
} catch (error) {
  console.error("Transaction Error:", error.message);
}

// Invalid withdrawal (insufficient funds)
try {
  console.log("Attempting to withdraw Rs.5000...");
  account.withdraw(5000);
} catch (error) {
  console.error("Withdrawal Blocked (Expected):", error.message);
}

// Invalid deposit (negative amount)
try {
  console.log("Attempting to deposit Rs.-300...");
  account.deposit(-300);
} catch (error) {
  console.error("Deposit Blocked (Expected):", error.message);
}

console.log(`Final Verified Balance: Rs.${account.getBalance()}`);
