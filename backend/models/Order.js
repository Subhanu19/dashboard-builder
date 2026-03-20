const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: [true, 'Order ID is required'],
    unique: true,
    trim: true,
    uppercase: true
  },
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
    minlength: [2, 'Customer name must be at least 2 characters'],
    maxlength: [100, 'Customer name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  product: {
    type: String,
    required: [true, 'Product is required'],
    trim: true,
    enum: {
      values: [
        'Fiber Internet 1 Gbps',
        'Fiber Internet 500 Mbps',
        'Fiber Internet 100 Mbps',
        'DSL 50 Mbps',
        'Business Fiber 1 Gbps',
        'Business Fiber 500 Mbps'
      ],
      message: '{VALUE} is not a valid product'
    }
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1'],
    max: [9999, 'Quantity cannot exceed 9999']
  },
  unitPrice: {
    type: Number,
    required: [true, 'Unit price is required'],
    min: [0.01, 'Unit price must be at least 0.01'],
    max: [99999.99, 'Unit price cannot exceed 99999.99']
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    required: true,
    enum: {
      values: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
      message: '{VALUE} is not a valid status'
    },
    default: 'Pending'
  },
  createdBy: {
    type: String,
    required: [true, 'Created by is required'],
    default: 'John Dollet'
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: { type: String, default: 'USA' }
  },
  paymentMethod: {
    type: String,
    enum: ['Credit Card', 'PayPal', 'Bank Transfer', 'Cash'],
    default: 'Credit Card'
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Compound indexes for better query performance
orderSchema.index({ orderId: 1, createdAt: -1 });
orderSchema.index({ customerName: 1, email: 1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ product: 1, status: 1 });

// Pre-save middleware to calculate total amount
orderSchema.pre('save', function(next) {
  if (this.isModified('quantity') || this.isModified('unitPrice')) {
    this.totalAmount = this.quantity * this.unitPrice;
  }
  this.updatedAt = Date.now();
  next();
});

// Pre-update middleware
orderSchema.pre('findOneAndUpdate', function(next) {
  const update = this.getUpdate();
  if (update.quantity || update.unitPrice) {
    const quantity = update.quantity || 0;
    const unitPrice = update.unitPrice || 0;
    update.totalAmount = quantity * unitPrice;
  }
  update.updatedAt = Date.now();
  next();
});

// Virtual for formatted order date
orderSchema.virtual('formattedDate').get(function() {
  return this.createdAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
});

// Virtual for order summary
orderSchema.virtual('summary').get(function() {
  return {
    id: this.orderId,
    customer: this.customerName,
    product: this.product,
    total: this.totalAmount,
    status: this.status
  };
});

// Static method to get orders by date range
orderSchema.statics.getByDateRange = function(startDate, endDate) {
  return this.find({
    createdAt: {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    }
  }).sort({ createdAt: -1 });
};

// Static method to get order statistics
orderSchema.statics.getStatistics = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$totalAmount' },
        averageOrderValue: { $avg: '$totalAmount' },
        totalQuantity: { $sum: '$quantity' },
        minOrderValue: { $min: '$totalAmount' },
        maxOrderValue: { $max: '$totalAmount' }
      }
    }
  ]);
};

// Static method to get orders by status
orderSchema.statics.getByStatus = function(status) {
  return this.find({ status }).sort({ createdAt: -1 });
};

// Instance method to cancel order
orderSchema.methods.cancel = function() {
  this.status = 'Cancelled';
  return this.save();
};

module.exports = mongoose.model('Order', orderSchema);