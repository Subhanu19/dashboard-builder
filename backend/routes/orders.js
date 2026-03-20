const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { validateOrder, validateObjectId } = require('../middleware/validation');
const { Parser } = require('json2csv');

// GET /api/orders - Get all orders with filtering, sorting, and pagination
router.get('/', async (req, res, next) => {
  try {
    const {
      filter = 'all',
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      status,
      product,
      search
    } = req.query;

    // Build filter query
    let dateQuery = {};
    const now = new Date();
    
    switch (filter) {
      case 'today':
        const todayStart = new Date(now.setHours(0, 0, 0, 0));
        const todayEnd = new Date(now.setHours(23, 59, 59, 999));
        dateQuery = { createdAt: { $gte: todayStart, $lte: todayEnd } };
        break;
      case 'week':
        const lastWeek = new Date(now.setDate(now.getDate() - 7));
        dateQuery = { createdAt: { $gte: lastWeek } };
        break;
      case 'month':
        const lastMonth = new Date(now.setMonth(now.getMonth() - 1));
        dateQuery = { createdAt: { $gte: lastMonth } };
        break;
      case '90days':
        const last90Days = new Date(now.setDate(now.getDate() - 90));
        dateQuery = { createdAt: { $gte: last90Days } };
        break;
      default:
        dateQuery = {};
    }

    // Additional filters
    const filters = { ...dateQuery };
    if (status) filters.status = status;
    if (product) filters.product = product;
    
    // Search functionality
    if (search) {
      filters.$or = [
        { customerName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { orderId: { $regex: search, $options: 'i' } }
      ];
    }

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute queries
    const [orders, total] = await Promise.all([
      Order.find(filters)
        .sort(sort)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Order.countDocuments(filters)
    ]);

    // Get statistics
    const statistics = await Order.getStatistics();

    res.json({
      orders,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
        hasNext: pageNum < Math.ceil(total / limitNum),
        hasPrev: pageNum > 1
      },
      filters: {
        applied: filter,
        status,
        product,
        search
      },
      statistics: statistics[0] || {}
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/export - Export orders as CSV
router.get('/export', async (req, res, next) => {
  try {
    const { filter = 'all', format = 'csv' } = req.query;
    
    // Build date filter
    let dateQuery = {};
    const now = new Date();
    
    switch (filter) {
      case 'today':
        const todayStart = new Date(now.setHours(0, 0, 0, 0));
        const todayEnd = new Date(now.setHours(23, 59, 59, 999));
        dateQuery = { createdAt: { $gte: todayStart, $lte: todayEnd } };
        break;
      case 'week':
        const lastWeek = new Date(now.setDate(now.getDate() - 7));
        dateQuery = { createdAt: { $gte: lastWeek } };
        break;
      case 'month':
        const lastMonth = new Date(now.setMonth(now.getMonth() - 1));
        dateQuery = { createdAt: { $gte: lastMonth } };
        break;
      case '90days':
        const last90Days = new Date(now.setDate(now.getDate() - 90));
        dateQuery = { createdAt: { $gte: last90Days } };
        break;
    }

    const orders = await Order.find(dateQuery).sort({ createdAt: -1 }).lean();

    if (format === 'csv') {
      const fields = [
        'orderId',
        'customerName',
        'email',
        'product',
        'quantity',
        'unitPrice',
        'totalAmount',
        'status',
        'createdBy',
        'createdAt'
      ];
      
      const json2csvParser = new Parser({ fields });
      const csv = json2csvParser.parse(orders);
      
      res.header('Content-Type', 'text/csv');
      res.attachment(`orders-${filter}-${Date.now()}.csv`);
      res.send(csv);
    } else {
      res.json(orders);
    }
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/statistics - Get order statistics
router.get('/statistics', async (req, res, next) => {
  try {
    const { filter = 'all' } = req.query;
    
    // Build date filter
    let dateQuery = {};
    const now = new Date();
    
    switch (filter) {
      case 'today':
        const todayStart = new Date(now.setHours(0, 0, 0, 0));
        const todayEnd = new Date(now.setHours(23, 59, 59, 999));
        dateQuery = { createdAt: { $gte: todayStart, $lte: todayEnd } };
        break;
      case 'week':
        const lastWeek = new Date(now.setDate(now.getDate() - 7));
        dateQuery = { createdAt: { $gte: lastWeek } };
        break;
      case 'month':
        const lastMonth = new Date(now.setMonth(now.getMonth() - 1));
        dateQuery = { createdAt: { $gte: lastMonth } };
        break;
      case '90days':
        const last90Days = new Date(now.setDate(now.getDate() - 90));
        dateQuery = { createdAt: { $gte: last90Days } };
        break;
    }

    const statistics = await Order.aggregate([
      { $match: dateQuery },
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

    // Get status breakdown
    const statusBreakdown = await Order.aggregate([
      { $match: dateQuery },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          revenue: { $sum: '$totalAmount' }
        }
      }
    ]);

    // Get product breakdown
    const productBreakdown = await Order.aggregate([
      { $match: dateQuery },
      {
        $group: {
          _id: '$product',
          count: { $sum: 1 },
          revenue: { $sum: '$totalAmount' }
        }
      },
      { $sort: { revenue: -1 } },
      { $limit: 5 }
    ]);

    res.json({
      summary: statistics[0] || {
        totalOrders: 0,
        totalRevenue: 0,
        averageOrderValue: 0,
        totalQuantity: 0
      },
      statusBreakdown,
      productBreakdown,
      period: filter
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/orders/:id - Get single order by ID
router.get('/:id', validateObjectId, async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
});

// POST /api/orders - Create new order
router.post('/', validateOrder, async (req, res, next) => {
  try {
    const { quantity, unitPrice } = req.body;
    const totalAmount = quantity * unitPrice;
    
    const order = new Order({
      ...req.body,
      totalAmount,
      orderId: req.body.orderId || `ORD-${Date.now()}`
    });
    
    await order.save();
    
    res.status(201).json({
      message: 'Order created successfully',
      order
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Order ID already exists' });
    }
    next(err);
  }
});

// POST /api/orders/bulk - Create multiple orders
router.post('/bulk', async (req, res, next) => {
  try {
    const orders = req.body.orders;
    
    if (!Array.isArray(orders) || orders.length === 0) {
      return res.status(400).json({ error: 'Orders array is required' });
    }

    // Calculate total amounts
    const ordersWithTotals = orders.map(order => ({
      ...order,
      totalAmount: order.quantity * order.unitPrice,
      orderId: order.orderId || `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`
    }));

    const createdOrders = await Order.insertMany(ordersWithTotals);
    
    res.status(201).json({
      message: `${createdOrders.length} orders created successfully`,
      orders: createdOrders
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/orders/:id - Update order
router.put('/:id', validateObjectId, validateOrder, async (req, res, next) => {
  try {
    const { quantity, unitPrice } = req.body;
    const totalAmount = quantity * unitPrice;
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { ...req.body, totalAmount },
      { new: true, runValidators: true }
    );
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({
      message: 'Order updated successfully',
      order
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/orders/:id/status - Update order status only
router.patch('/:id/status', validateObjectId, async (req, res, next) => {
  try {
    const { status } = req.body;
    
    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({
      message: 'Order status updated successfully',
      order
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/orders/:id - Delete order
router.delete('/:id', validateObjectId, async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({
      message: 'Order deleted successfully',
      order
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/orders/bulk-delete - Delete multiple orders
router.post('/bulk-delete', async (req, res, next) => {
  try {
    const { ids } = req.body;
    
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'Order IDs array is required' });
    }

    const result = await Order.deleteMany({ _id: { $in: ids } });
    
    res.json({
      message: `${result.deletedCount} orders deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;