const express = require('express');
const router = express.Router();
const Dashboard = require('../models/Dashboard');
const { validateDashboard, validateObjectId } = require('../middleware/validation');

// GET /api/dashboard - Get all dashboards or latest active
router.get('/', async (req, res, next) => {
  try {
    const { all, limit = 10 } = req.query;
    
    if (all === 'true') {
      // Get all dashboards with pagination
      const dashboards = await Dashboard.find()
        .sort({ updatedAt: -1 })
        .limit(parseInt(limit))
        .lean();
      
      return res.json({
        dashboards,
        count: dashboards.length
      });
    }
    
    // Get latest active dashboard
    let dashboard = await Dashboard.findOne({ isActive: true })
      .sort({ updatedAt: -1 });
    
    if (!dashboard) {
      // Create default dashboard if none exists
      dashboard = new Dashboard({
        name: 'My Dashboard',
        widgets: [],
        settings: {
          gridColumns: 12,
          gridRowHeight: 100,
          darkMode: false,
          autoSave: true
        }
      });
      await dashboard.save();
    }
    
    res.json(dashboard);
  } catch (err) {
    next(err);
  }
});

// GET /api/dashboard/:id - Get specific dashboard by ID
router.get('/:id', validateObjectId, async (req, res, next) => {
  try {
    const dashboard = await Dashboard.findById(req.params.id);
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    res.json(dashboard);
  } catch (err) {
    next(err);
  }
});

// POST /api/dashboard - Create new dashboard
router.post('/', validateDashboard, async (req, res, next) => {
  try {
    const { name, description, widgets, settings, tags } = req.body;
    
    // If this is set as active, deactivate others
    if (req.body.isActive) {
      await Dashboard.updateMany(
        { isActive: true },
        { isActive: false }
      );
    }
    
    const dashboard = new Dashboard({
      name: name || 'My Dashboard',
      description,
      widgets: widgets || [],
      settings: settings || {
        gridColumns: 12,
        gridRowHeight: 100,
        darkMode: false,
        autoSave: true
      },
      tags: tags || [],
      isActive: req.body.isActive || false
    });
    
    await dashboard.save();
    
    res.status(201).json({
      message: 'Dashboard created successfully',
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/dashboard/:id - Update entire dashboard
router.put('/:id', validateObjectId, validateDashboard, async (req, res, next) => {
  try {
    // If this is set as active, deactivate others
    if (req.body.isActive) {
      await Dashboard.updateMany(
        { _id: { $ne: req.params.id }, isActive: true },
        { isActive: false }
      );
    }
    
    const dashboard = await Dashboard.findByIdAndUpdate(
      req.params.id,
      { ...req.body, version: req.body.version + 1 },
      { new: true, runValidators: true }
    );
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    res.json({
      message: 'Dashboard updated successfully',
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/dashboard/:id - Partially update dashboard
router.patch('/:id', validateObjectId, async (req, res, next) => {
  try {
    const updates = req.body;
    
    // If setting as active, deactivate others
    if (updates.isActive) {
      await Dashboard.updateMany(
        { _id: { $ne: req.params.id }, isActive: true },
        { isActive: false }
      );
    }
    
    // Increment version
    updates.version = await Dashboard.findById(req.params.id)
      .then(d => (d?.version || 0) + 1);
    
    const dashboard = await Dashboard.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    res.json({
      message: 'Dashboard updated successfully',
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/dashboard/:id/widgets - Add widget to dashboard
router.post('/:id/widgets', validateObjectId, async (req, res, next) => {
  try {
    const dashboard = await Dashboard.findById(req.params.id);
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    const widget = req.body;
    await dashboard.addWidget(widget);
    
    res.status(201).json({
      message: 'Widget added successfully',
      widget,
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/dashboard/:id/widgets/:widgetId - Update specific widget
router.put('/:id/widgets/:widgetId', validateObjectId, async (req, res, next) => {
  try {
    const dashboard = await Dashboard.findById(req.params.id);
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    await dashboard.updateWidget(req.params.widgetId, req.body);
    
    res.json({
      message: 'Widget updated successfully',
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/dashboard/:id/widgets/:widgetId - Remove widget from dashboard
router.delete('/:id/widgets/:widgetId', validateObjectId, async (req, res, next) => {
  try {
    const dashboard = await Dashboard.findById(req.params.id);
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    await dashboard.removeWidget(req.params.widgetId);
    
    res.json({
      message: 'Widget removed successfully',
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/dashboard/:id/reorder - Reorder widgets
router.post('/:id/reorder', validateObjectId, async (req, res, next) => {
  try {
    const { widgetOrder } = req.body;
    
    if (!Array.isArray(widgetOrder)) {
      return res.status(400).json({ error: 'widgetOrder must be an array' });
    }
    
    const dashboard = await Dashboard.findById(req.params.id);
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    await dashboard.reorderWidgets(widgetOrder);
    
    res.json({
      message: 'Widgets reordered successfully',
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/dashboard/:id/clone - Clone dashboard
router.post('/:id/clone', validateObjectId, async (req, res, next) => {
  try {
    const sourceDashboard = await Dashboard.findById(req.params.id);
    
    if (!sourceDashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    const clonedDashboard = new Dashboard({
      name: `${sourceDashboard.name} (Copy)`,
      description: sourceDashboard.description,
      widgets: sourceDashboard.widgets.map(w => ({
        ...w.toObject(),
        id: `${w.id}-copy-${Date.now()}`
      })),
      settings: sourceDashboard.settings,
      tags: sourceDashboard.tags,
      isActive: false
    });
    
    await clonedDashboard.save();
    
    res.status(201).json({
      message: 'Dashboard cloned successfully',
      dashboard: clonedDashboard
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/dashboard/:id - Delete dashboard
router.delete('/:id', validateObjectId, async (req, res, next) => {
  try {
    const dashboard = await Dashboard.findByIdAndDelete(req.params.id);
    
    if (!dashboard) {
      return res.status(404).json({ error: 'Dashboard not found' });
    }
    
    res.json({
      message: 'Dashboard deleted successfully',
      dashboard
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/dashboard/stats/overview - Get dashboard statistics
router.get('/stats/overview', async (req, res, next) => {
  try {
    const [totalDashboards, activeDashboard, widgetStats] = await Promise.all([
      Dashboard.countDocuments(),
      Dashboard.findOne({ isActive: true }),
      Dashboard.aggregate([
        { $unwind: '$widgets' },
        {
          $group: {
            _id: '$widgets.type',
            count: { $sum: 1 }
          }
        }
      ])
    ]);
    
    res.json({
      totalDashboards,
      hasActiveDashboard: !!activeDashboard,
      activeDashboardName: activeDashboard?.name,
      widgetDistribution: widgetStats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {}),
      totalWidgets: widgetStats.reduce((sum, stat) => sum + stat.count, 0)
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;