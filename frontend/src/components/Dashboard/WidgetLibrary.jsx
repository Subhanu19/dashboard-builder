import React from 'react';
import { useDashboard } from '../../contexts/DashboardContext';
import { WIDGET_TYPES } from '../../utils/constants';
import {
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ChartPieIcon,
  TableCellsIcon,
  CurrencyDollarIcon,
} from '@heroicons/react/24/outline';

const WidgetLibrary = () => {
  const { addWidget } = useDashboard();

  const getIcon = (type) => {
    switch (type) {
      case 'kpi':
        return <CurrencyDollarIcon className="w-8 h-8" />;
      case 'bar':
        return <ChartBarIcon className="w-8 h-8" />;
      case 'line':
        return <ArrowTrendingUpIcon className="w-8 h-8" />;
      case 'pie':
        return <ChartPieIcon className="w-8 h-8" />;
      case 'table':
        return <TableCellsIcon className="w-8 h-8" />;
      default:
        return <ChartBarIcon className="w-8 h-8" />;
    }
  };

  const handleAddWidget = (widgetType) => {
    // Disabled - only drag and drop allowed
    // addWidget(widgetType.type, widgetType.title);
  };

  const handleDragStart = (e, widget) => {
    e.dataTransfer.effectAllowed = 'copy';
    e.dataTransfer.setData('widgetType', JSON.stringify(widget));
  };

  return (
    <div className="space-y-2.5">
      {WIDGET_TYPES.map((widget) => (
        <button
          key={widget.type}
          draggable
          onDragStart={(e) => handleDragStart(e, widget)}
          className="w-full flex items-center gap-3 px-5 py-4 bg-white dark:bg-gray-800/50 border-2 border-gray-200 dark:border-gray-700/50 rounded-xl hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all duration-200 group cursor-grab active:cursor-grabbing active:opacity-70 shadow-soft hover:shadow-md-soft"
          disabled
        >
          <div className="text-gray-400 dark:text-gray-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex-shrink-0 transition-colors">
            {getIcon(widget.type)}
          </div>
          <div className="flex-1 text-left">
            <div className="font-semibold text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {widget.title}
            </div>
            <div className="text-xs text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-400 transition-colors mt-0.5">
              📌 Drag to canvas
            </div>
          </div>
          <div className="text-xl opacity-0 group-hover:opacity-100 transition-all transform group-hover:scale-110">
            ↗️
          </div>
        </button>
      ))}
    </div>
  );
};

export default WidgetLibrary;