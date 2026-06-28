const { validationResult } = require('express-validator');
const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

const addBook = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { title, author, isbn, category, quantity, availableQuantity } = req.body;

  try {
    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return res.status(400).json({ success: false, message: 'Book with this ISBN already exists' });
    }

    const book = await Book.create({ title, author, isbn, category, quantity, availableQuantity });
    res.status(201).json({ success: true, book });
  } catch (error) {
    next(error);
  }
};

const getBooks = async (req, res, next) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const search = req.query.search ? req.query.search.trim() : null;
  const category = req.query.category ? req.query.category.trim() : null;

  const filter = {};
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } },
      { isbn: { $regex: search, $options: 'i' } },
    ];
  }
  if (category) {
    filter.category = category;
  }

  try {
    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      books,
    });
  } catch (error) {
    next(error);
  }
};

const getBookById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    res.json({ success: true, book });
  } catch (error) {
    next(error);
  }
};

const updateBook = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { id } = req.params;
  const { title, author, isbn, category, quantity, availableQuantity } = req.body;

  try {
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    book.title = title;
    book.author = author;
    book.isbn = isbn;
    book.category = category;
    book.quantity = quantity;
    book.availableQuantity = availableQuantity;

    await book.save();
    res.json({ success: true, book });
  } catch (error) {
    next(error);
  }
};

const deleteBook = async (req, res, next) => {
  const { id } = req.params;

  try {
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    await Book.deleteOne({ _id: book._id });
    res.json({ success: true, message: 'Book deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const borrowBook = async (req, res, next) => {
  const { id } = req.params;
  const memberId = req.user._id;

  try {
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({ success: false, message: 'Book not found' });
    }

    if (book.availableQuantity <= 0) {
      return res.status(400).json({ success: false, message: 'Book is currently unavailable' });
    }

    const existingBorrow = await Borrow.findOne({ memberId, bookId: book._id, status: 'borrowed' });
    if (existingBorrow) {
      return res.status(400).json({ success: false, message: 'You already borrowed this book' });
    }

    const borrowRecord = await Borrow.create({ memberId, bookId: book._id });
    book.availableQuantity -= 1;
    await book.save();

    res.status(201).json({ success: true, borrowRecord });
  } catch (error) {
    next(error);
  }
};

const returnBook = async (req, res, next) => {
  const { id } = req.params;
  const memberId = req.user._id;

  try {
    const borrowRecord = await Borrow.findOne({ memberId, bookId: id, status: 'borrowed' });
    if (!borrowRecord) {
      return res.status(400).json({ success: false, message: 'No active borrow record found for this book' });
    }

    borrowRecord.status = 'returned';
    borrowRecord.returnDate = new Date();
    await borrowRecord.save();

    const book = await Book.findById(id);
    if (book) {
      book.availableQuantity += 1;
      await book.save();
    }

    res.json({ success: true, borrowRecord });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addBook,
  getBooks,
  getBookById,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
};
