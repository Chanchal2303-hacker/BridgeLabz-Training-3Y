"use strict";

/**
 * Assignment 4 - Q3: Library Management System (Classes + Objects)
 *
 * Defines a Book class with issueBook() and returnBook() methods,
 * lists available books, and issues books by searching ISBN.
 */

class Book {
  /**
   * @param {string} title - Book title
   * @param {string} author - Book author
   * @param {string} isbn - Unique ISBN identifier
   * @param {boolean} [isIssued=false] - Initial issue status
   */
  constructor(title, author, isbn, isIssued = false) {
    this.title = title;
    this.author = author;
    this.ISBN = isbn;
    this.isIssued = isIssued;
  }

  /**
   * Marks the book as issued if currently available.
   * @returns {boolean} True if issued successfully, false if already issued
   */
  issueBook() {
    if (this.isIssued) {
      console.log(`"${this.title}" (ISBN: ${this.ISBN}) is already issued.`);
      return false;
    }
    this.isIssued = true;
    console.log(`Issued "${this.title}" (ISBN: ${this.ISBN}) successfully.`);
    return true;
  }

  /**
   * Marks the book as returned if currently issued.
   * @returns {boolean} True if returned, false if it was not issued
   */
  returnBook() {
    if (!this.isIssued) {
      console.log(`"${this.title}" (ISBN: ${this.ISBN}) was not issued.`);
      return false;
    }
    this.isIssued = false;
    console.log(`Returned "${this.title}" (ISBN: ${this.ISBN}) successfully.`);
    return true;
  }

  /**
   * Returns formatted book information.
   * @returns {string}
   */
  getSummary() {
    const status = this.isIssued ? "Issued" : "Available";
    return `${this.title} by ${this.author} [ISBN: ${this.ISBN}] - ${status}`;
  }
}

/**
 * Displays all books that are currently not issued.
 * @param {Book[]} catalog
 */
function displayAvailableBooks(catalog) {
  const available = catalog.filter((book) => !book.isIssued);
  console.log("\n=== Available Books ===");
  if (available.length === 0) {
    console.log("No books currently available.");
    return;
  }
  available.forEach((book) => console.log(`- ${book.getSummary()}`));
}

/**
 * Searches for a book by ISBN and issues it if found.
 * @param {Book[]} catalog
 * @param {string} isbn
 * @returns {boolean}
 */
function issueBookByISBN(catalog, isbn) {
  const target = catalog.find((book) => book.ISBN === isbn);
  if (!target) {
    console.log(`No book found with ISBN: ${isbn}`);
    return false;
  }
  return target.issueBook();
}

// Create an array of Book objects
const libraryCatalog = [
  new Book("Eloquent JavaScript", "Marijn Haverbeke", "978-1593279509"),
  new Book("You Don't Know JS", "Kyle Simpson", "978-1491904244"),
  new Book("Clean Code", "Robert C. Martin", "978-0132350884", true),
  new Book("JavaScript: The Good Parts", "Douglas Crockford", "978-0596517748"),
];

displayAvailableBooks(libraryCatalog);

console.log("\n=== Issuing Book by ISBN ===");
issueBookByISBN(libraryCatalog, "978-1593279509");
issueBookByISBN(libraryCatalog, "978-0132350884"); // already issued
issueBookByISBN(libraryCatalog, "000-0000000000"); // non-existent ISBN

displayAvailableBooks(libraryCatalog);

console.log("\n=== Returning a Book ===");
libraryCatalog[2].returnBook();
displayAvailableBooks(libraryCatalog);
