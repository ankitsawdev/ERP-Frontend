// Mock data for books
let books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    isbn: "978-0-7432-7356-5",
    publisher: "Scribner",
    year: 1925,
    quantity: 5,
    available: 3,
    shelfLocation: "Fiction A1",
    createdAt: "2024-01-01T10:00:00Z"
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    isbn: "978-0-06-112008-4",
    publisher: "HarperCollins",
    year: 1960,
    quantity: 3,
    available: 2,
    shelfLocation: "Fiction A2",
    createdAt: "2024-01-02T11:30:00Z"
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    isbn: "978-0-452-28423-4",
    publisher: "Signet Classics",
    year: 1949,
    quantity: 4,
    available: 4,
    shelfLocation: "Fiction A3",
    createdAt: "2024-01-03T09:15:00Z"
  }
];

// Mock transactions (issue/return records)
let transactions = [
  {
    id: 1,
    bookId: 1,
    bookTitle: "The Great Gatsby",
    studentId: "STU001",
    studentName: "Alice Johnson",
    issueDate: "2024-03-01",
    dueDate: "2024-03-15",
    returnDate: null,
    status: "issued"
  },
  {
    id: 2,
    bookId: 2,
    bookTitle: "To Kill a Mockingbird",
    studentId: "STU002",
    studentName: "Charlie Brown",
    issueDate: "2024-03-05",
    dueDate: "2024-03-19",
    returnDate: "2024-03-12",
    status: "returned"
  }
];

let nextBookId = books.length + 1;
let nextTransactionId = transactions.length + 1;

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const librarianService = {
  // Book management
  getAllBooks: async (filters = {}) => {
    await delay(500);
    let result = [...books];
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(searchLower) ||
        b.author.toLowerCase().includes(searchLower) ||
        b.isbn.includes(searchLower)
      );
    }
    if (filters.available !== undefined) {
      result = result.filter(b => b.available > 0);
    }
    return result;
  },

  getBookById: async (id) => {
    await delay(300);
    const book = books.find(b => b.id === parseInt(id));
    if (!book) throw new Error("Book not found");
    return { ...book };
  },

  createBook: async (data) => {
    await delay(500);
    const newBook = {
      id: nextBookId++,
      ...data,
      quantity: parseInt(data.quantity),
      available: parseInt(data.quantity), // initially all copies available
      createdAt: new Date().toISOString()
    };
    books.push(newBook);
    return newBook;
  },

  updateBook: async (id, data) => {
    await delay(500);
    const index = books.findIndex(b => b.id === parseInt(id));
    if (index === -1) throw new Error("Book not found");
    const oldBook = books[index];
    const newQuantity = parseInt(data.quantity);
    const newAvailable = oldBook.available + (newQuantity - oldBook.quantity);
    books[index] = {
      ...oldBook,
      ...data,
      quantity: newQuantity,
      available: newAvailable,
      updatedAt: new Date().toISOString()
    };
    return books[index];
  },

  deleteBook: async (id) => {
    await delay(500);
    const index = books.findIndex(b => b.id === parseInt(id));
    if (index === -1) throw new Error("Book not found");
    // Check if book has any issued copies
    const issuedCount = transactions.filter(t => t.bookId === parseInt(id) && t.status === "issued").length;
    if (issuedCount > 0) throw new Error("Cannot delete book with issued copies");
    books.splice(index, 1);
    return { success: true };
  },

  // Issue/Return
  issueBook: async (bookId, studentId, studentName) => {
    await delay(500);
    const book = books.find(b => b.id === bookId);
    if (!book) throw new Error("Book not found");
    if (book.available <= 0) throw new Error("No copies available");

    // Check if student already has this book issued and not returned
    const existing = transactions.find(t => t.bookId === bookId && t.studentId === studentId && t.status === "issued");
    if (existing) throw new Error("Student already has this book issued");

    const issueDate = new Date().toISOString().split('T')[0];
    const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]; // 14 days later

    const newTransaction = {
      id: nextTransactionId++,
      bookId,
      bookTitle: book.title,
      studentId,
      studentName,
      issueDate,
      dueDate,
      returnDate: null,
      status: "issued"
    };
    transactions.push(newTransaction);
    book.available--;
    return newTransaction;
  },

  returnBook: async (transactionId) => {
    await delay(500);
    const transaction = transactions.find(t => t.id === transactionId);
    if (!transaction) throw new Error("Transaction not found");
    if (transaction.status === "returned") throw new Error("Book already returned");
    const book = books.find(b => b.id === transaction.bookId);
    if (!book) throw new Error("Book not found");

    transaction.returnDate = new Date().toISOString().split('T')[0];
    transaction.status = "returned";
    book.available++;
    return transaction;
  },

  getIssuedBooks: async () => {
    await delay(300);
    return transactions.filter(t => t.status === "issued");
  },

  getTransactionHistory: async () => {
    await delay(300);
    return [...transactions];
  },

  getStats: async () => {
    await delay(300);
    const totalBooks = books.length;
    const totalCopies = books.reduce((sum, b) => sum + b.quantity, 0);
    const availableCopies = books.reduce((sum, b) => sum + b.available, 0);
    const issuedCopies = totalCopies - availableCopies;
    return {
      totalBooks,
      totalCopies,
      availableCopies,
      issuedCopies
    };
  }
};