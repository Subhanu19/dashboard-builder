const mongoose = require('mongoose');

const widgetConfigSchema = new mongoose.Schema({
  metric: { type: String, default: 'sum' },
  field: { type: String, default: 'totalAmount' },
  format: { type: String, default: 'currency' },
  xAxis: { type: String },
  yAxis: { type: String },
  color: { type: String, default: '#3b82f6' },
  showLabels: { type: Boolean, default: false },
  categoryField: { type: String },
  valueField: { type: String },
  showLegend: { type: Boolean, default: false },
  columns: [{ type: String }],
  pageSize: { type: Number, default: 5 },
  fontSize: { type: String, default: 'sm' },
  headerColor: { type: String, default: '#f3f4f6' }
}, { _id: false });

const widgetSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    required: true,
    enum: ['kpi', 'bar', 'line', 'pie', 'table']
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: [50, 'Title cannot exceed 50 characters']
  },
  config: {
    type: widgetConfigSchema,
    default: () => ({})
  },
  layout: {
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 },
    w: { type: Number, default: 3, min: 1, max: 12 },
    h: { type: Number, default: 2, min: 1, max: 12 }
  }
}, {
  timestamps: true
});

const dashboardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Dashboard name is required'],
    trim: true,
    default: 'My Dashboard',
    maxlength: [100, 'Dashboard name cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  widgets: [widgetSchema],
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: String,
    default: 'system'
  },
  version: {
    type: Number,
    default: 1
  },
  settings: {
    gridColumns: { type: Number, default: 12 },
    gridRowHeight: { type: Number, default: 100 },
    darkMode: { type: Boolean, default: false },
    autoSave: { type: Boolean, default: true }
  },
  tags: [String]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
dashboardSchema.index({ createdAt: -1 });
dashboardSchema.index({ isActive: 1, updatedAt: -1 });
dashboardSchema.index({ 'widgets.type': 1 });

// Pre-save middleware to update version
dashboardSchema.pre('save', async function() {
  if (this.isModified('widgets')) {
    this.version += 1;
  }
});

// Virtual for widget count
dashboardSchema.virtual('widgetCount').get(function() {
  return this.widgets.length;
});

// Virtual for layout summary
dashboardSchema.virtual('layoutSummary').get(function() {
  return this.widgets.map(w => ({
    id: w.id,
    type: w.type,
    position: `(${w.layout.x}, ${w.layout.y})`,
    size: `${w.layout.w}x${w.layout.h}`
  }));
});

// Static method to get active dashboard
dashboardSchema.statics.getActive = function() {
  return this.findOne({ isActive: true }).sort({ updatedAt: -1 });
};

// Static method to find dashboards by widget type
dashboardSchema.statics.findByWidgetType = function(type) {
  return this.find({ 'widgets.type': type });
};

// Instance method to add widget
dashboardSchema.methods.addWidget = function(widgetData) {
  this.widgets.push(widgetData);
  return this.save();
};

// Instance method to remove widget
dashboardSchema.methods.removeWidget = function(widgetId) {
  this.widgets = this.widgets.filter(w => w.id !== widgetId);
  return this.save();
};

// Instance method to update widget
dashboardSchema.methods.updateWidget = function(widgetId, updates) {
  const widget = this.widgets.id(widgetId);
  if (widget) {
    Object.assign(widget, updates);
  }
  return this.save();
};

// Instance method to reorder widgets
dashboardSchema.methods.reorderWidgets = function(newOrder) {
  const widgetMap = new Map(this.widgets.map(w => [w.id, w]));
  this.widgets = newOrder.map(id => widgetMap.get(id)).filter(w => w);
  return this.save();
};

module.exports = mongoose.model('Dashboard', dashboardSchema);