export const DATE_FILTER_OPTIONS = [
  { value: 'all', label: 'All Time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'Last 7 Days' },
  { value: 'month', label: 'Last 30 Days' },
  { value: '90days', label: 'Last 90 Days' },
];

export const PRODUCT_OPTIONS = [
  'Fiber Internet 1 Gbps',
  'Fiber Internet 500 Mbps',
  'Fiber Internet 100 Mbps',
  'DSL 50 Mbps',
  'Business Fiber 1 Gbps',
];

export const ORDER_STATUS_OPTIONS = [
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const WIDGET_TYPES = [
  { type: 'kpi', title: 'KPI Card', icon: '📊', defaultLayout: { w: 3, h: 2 } },
  { type: 'bar', title: 'Bar Chart', icon: '📈', defaultLayout: { w: 6, h: 4 } },
  { type: 'line', title: 'Line Chart', icon: '📉', defaultLayout: { w: 6, h: 4 } },
  { type: 'pie', title: 'Pie Chart', icon: '🥧', defaultLayout: { w: 4, h: 4 } },
  { type: 'table', title: 'Data Table', icon: '📋', defaultLayout: { w: 8, h: 5 } },
];

export const METRIC_OPTIONS = [
  { value: 'sum', label: 'Sum' },
  { value: 'avg', label: 'Average' },
  { value: 'count', label: 'Count' },
  { value: 'min', label: 'Minimum' },
  { value: 'max', label: 'Maximum' },
];

export const FIELD_OPTIONS = [
  { value: 'totalAmount', label: 'Total Amount' },
  { value: 'quantity', label: 'Quantity' },
  { value: 'unitPrice', label: 'Unit Price' },
];

export const COLOR_OPTIONS = [
  { value: '#3b82f6', label: 'Blue' },
  { value: '#ef4444', label: 'Red' },
  { value: '#10b981', label: 'Green' },
  { value: '#f59e0b', label: 'Orange' },
  { value: '#8b5cf6', label: 'Purple' },
  { value: '#ec4899', label: 'Pink' },
];

export const TABLE_COLUMNS = [
  { value: 'orderId', label: 'Order ID' },
  { value: 'customerName', label: 'Customer Name' },
  { value: 'email', label: 'Email' },
  { value: 'product', label: 'Product' },
  { value: 'quantity', label: 'Quantity' },
  { value: 'unitPrice', label: 'Unit Price' },
  { value: 'totalAmount', label: 'Total Amount' },
  { value: 'status', label: 'Status' },
  { value: 'createdBy', label: 'Created By' },
  { value: 'createdAt', label: 'Created Date' },
];