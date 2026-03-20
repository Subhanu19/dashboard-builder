import React, { useState } from 'react';
import {
  METRIC_OPTIONS,
  FIELD_OPTIONS,
  COLOR_OPTIONS,
  TABLE_COLUMNS,
} from '../../utils/constants';
import { XMarkIcon } from '@heroicons/react/24/outline';

const WidgetConfigPanel = ({ widget, onSave, onClose }) => {
  const [config, setConfig] = useState(widget.config || {});

  const handleChange = (key, value) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(config);
  };

  const renderConfigFields = () => {
    switch (widget.type) {
      case 'kpi':
        return (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Metric</label>
              <select
                value={config.metric || 'sum'}
                onChange={(e) => handleChange('metric', e.target.value)}
                className="input-field"
              >
                {METRIC_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Field</label>
              <select
                value={config.field || 'totalAmount'}
                onChange={(e) => handleChange('field', e.target.value)}
                className="input-field"
              >
                {FIELD_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Format</label>
              <select
                value={config.format || 'currency'}
                onChange={(e) => handleChange('format', e.target.value)}
                className="input-field"
              >
                <option value="currency">Currency</option>
                <option value="number">Number</option>
                <option value="percentage">Percentage</option>
              </select>
            </div>
          </>
        );

      case 'bar':
      case 'line':
        return (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">X-Axis</label>
              <select
                value={config.xAxis || 'product'}
                onChange={(e) => handleChange('xAxis', e.target.value)}
                className="input-field"
              >
                <option value="product">Product</option>
                <option value="status">Status</option>
                <option value="customerName">Customer</option>
                <option value="createdAt">Date</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Y-Axis</label>
              <select
                value={config.yAxis || 'totalAmount'}
                onChange={(e) => handleChange('yAxis', e.target.value)}
                className="input-field"
              >
                <option value="totalAmount">Total Amount</option>
                <option value="quantity">Quantity</option>
                <option value="count">Count</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Color</label>
              <select
                value={config.color || '#3b82f6'}
                onChange={(e) => handleChange('color', e.target.value)}
                className="input-field"
              >
                {COLOR_OPTIONS.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showLabels"
                checked={config.showLabels || false}
                onChange={(e) => handleChange('showLabels', e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <label htmlFor="showLabels" className="text-sm">Show Labels</label>
            </div>
          </>
        );

      case 'pie':
        return (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Category Field</label>
              <select
                value={config.categoryField || 'product'}
                onChange={(e) => handleChange('categoryField', e.target.value)}
                className="input-field"
              >
                <option value="product">Product</option>
                <option value="status">Status</option>
                <option value="customerName">Customer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Value Field</label>
              <select
                value={config.valueField || 'totalAmount'}
                onChange={(e) => handleChange('valueField', e.target.value)}
                className="input-field"
              >
                <option value="totalAmount">Total Amount</option>
                <option value="quantity">Quantity</option>
                <option value="count">Count</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="showLegend"
                checked={config.showLegend || false}
                onChange={(e) => handleChange('showLegend', e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <label htmlFor="showLegend" className="text-sm">Show Legend</label>
            </div>
          </>
        );

      case 'table':
        return (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Columns</label>
              <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg p-2">
                {TABLE_COLUMNS.map(column => (
                  <label key={column.value} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={(config.columns || ['orderId', 'customerName', 'totalAmount']).includes(column.value)}
                      onChange={(e) => {
                        const currentColumns = config.columns || ['orderId', 'customerName', 'totalAmount'];
                        const newColumns = e.target.checked
                          ? [...currentColumns, column.value]
                          : currentColumns.filter(c => c !== column.value);
                        handleChange('columns', newColumns);
                      }}
                      className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    {column.label}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Page Size</label>
              <select
                value={config.pageSize || 5}
                onChange={(e) => handleChange('pageSize', parseInt(e.target.value))}
                className="input-field"
              >
                <option value={5}>5 rows</option>
                <option value={10}>10 rows</option>
                <option value={20}>20 rows</option>
                <option value={50}>50 rows</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Font Size</label>
              <select
                value={config.fontSize || 'sm'}
                onChange={(e) => handleChange('fontSize', e.target.value)}
                className="input-field"
              >
                <option value="xs">Extra Small</option>
                <option value="sm">Small</option>
                <option value="base">Base</option>
                <option value="lg">Large</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Header Color</label>
              <input
                type="color"
                value={config.headerColor || '#f3f4f6'}
                onChange={(e) => handleChange('headerColor', e.target.value)}
                className="w-full h-10 p-1 border border-gray-300 dark:border-gray-600 rounded"
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold">Configure Widget: {widget.title}</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {renderConfigFields()}

          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WidgetConfigPanel;