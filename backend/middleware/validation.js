const { body, param, validationResult } = require('express-validator');
const mongoose = require('mongoose');

// Order validation rules
const validateOrder = [
  body('customerName')
    .trim()
    .notEmpty().withMessage('Customer name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Customer name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s-']+$/).withMessage('Customer name can only contain letters, spaces, hyphens and apostrophes'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  
  body('product')
    .trim()
    .notEmpty().withMessage('Product is required')
    .isIn([
      'Fiber Internet 1 Gbps',
      'Fiber Internet 500 Mbps',
      'Fiber Internet 100 Mbps',
      'DSL 50 Mbps',
      'Business Fiber 1 Gbps',
      'Business Fiber 500 Mbps'
    ]).withMessage('Invalid product selection'),
  
  body('quantity')
    .notEmpty().withMessage('Quantity is required')
    .isInt({ min: 1, max: 9999 }).withMessage('Quantity must be between 1 and 9999')
    .toInt(),
  
  body('unitPrice')
    .notEmpty().withMessage('Unit price is required')
    .isFloat({ min: 0.01, max: 99999.99 }).withMessage('Unit price must be between 0.01 and 99999.99')
    .toFloat(),
  
  body('status')
    .optional()
    .isIn(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'])
    .withMessage('Invalid status'),
  
  body('paymentMethod')
    .optional()
    .isIn(['Credit Card', 'PayPal', 'Bank Transfer', 'Cash'])
    .withMessage('Invalid payment method'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Notes cannot exceed 500 characters'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array().map(err => ({
          field: err.path,
          message: err.msg
        }))
      });
    }
    next();
  }
];

// Dashboard validation rules
const validateDashboard = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 }).withMessage('Dashboard name must be between 3 and 100 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  
  body('widgets')
    .optional()
    .isArray().withMessage('Widgets must be an array'),
  
  body('widgets.*.id')
    .optional()
    .isString().withMessage('Widget ID must be a string')
    .notEmpty().withMessage('Widget ID is required'),
  
  body('widgets.*.type')
    .optional()
    .isIn(['kpi', 'bar', 'line', 'pie', 'table'])
    .withMessage('Invalid widget type'),
  
  body('widgets.*.title')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Widget title cannot exceed 50 characters'),
  
  body('widgets.*.layout')
    .optional()
    .isObject().withMessage('Widget layout must be an object'),
  
  body('widgets.*.layout.w')
    .optional()
    .isInt({ min: 1, max: 12 }).withMessage('Widget width must be between 1 and 12'),
  
  body('widgets.*.layout.h')
    .optional()
    .isInt({ min: 1, max: 12 }).withMessage('Widget height must be between 1 and 12'),
  
  body('settings.gridColumns')
    .optional()
    .isInt({ min: 1, max: 24 }).withMessage('Grid columns must be between 1 and 24'),
  
  body('settings.gridRowHeight')
    .optional()
    .isInt({ min: 20, max: 200 }).withMessage('Grid row height must be between 20 and 200'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed',
        details: errors.array().map(err => ({
          field: err.path,
          message: err.msg
        }))
      });
    }
    next();
  }
];

// ObjectId validation middleware
const validateObjectId = (req, res, next) => {
  const id = req.params.id;
  
  if (id && !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ 
      error: 'Invalid ID format',
      message: 'The provided ID is not a valid MongoDB ObjectId'
    });
  }
  
  next();
};

// Query parameters validation
const validateQueryParams = (req, res, next) => {
  const { page, limit } = req.query;
  
  if (page && (isNaN(page) || parseInt(page) < 1)) {
    return res.status(400).json({ error: 'Page must be a positive number' });
  }
  
  if (limit && (isNaN(limit) || parseInt(limit) < 1 || parseInt(limit) > 100)) {
    return res.status(400).json({ error: 'Limit must be between 1 and 100' });
  }
  
  next();
};

// Date range validation
const validateDateRange = (req, res, next) => {
  const { startDate, endDate } = req.query;
  
  if (startDate && isNaN(Date.parse(startDate))) {
    return res.status(400).json({ error: 'Invalid start date format' });
  }
  
  if (endDate && isNaN(Date.parse(endDate))) {
    return res.status(400).json({ error: 'Invalid end date format' });
  }
  
  if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
    return res.status(400).json({ error: 'Start date cannot be after end date' });
  }
  
  next();
};

module.exports = {
  validateOrder,
  validateDashboard,
  validateObjectId,
  validateQueryParams,
  validateDateRange
};