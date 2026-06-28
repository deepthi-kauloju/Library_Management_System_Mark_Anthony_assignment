const { body } = require('express-validator');

const registerValidation = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['member', 'librarian']).withMessage('Role must be either member or librarian'),
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const bookValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('author').notEmpty().withMessage('Author is required'),
  body('isbn').notEmpty().withMessage('ISBN is required'),
  body('quantity').isInt({ min: 0 }).withMessage('Quantity must be zero or greater'),
  body('availableQuantity').isInt({ min: 0 }).withMessage('Available quantity must be zero or greater'),
];

module.exports = {
  registerValidation,
  loginValidation,
  bookValidation,
};
