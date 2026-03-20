import React, { useState } from 'react';
import { useOrders } from '../../contexts/OrderContext';
import {
  KPICard,
  BarChartWidget,
  LineChartWidget,
  PieChartWidget,
  DataTableWidget,
} from '../Widgets';
import WidgetConfigPanel from './WidgetConfigPanel';
import { 
  ArrowsPointingOutIcon,
  PencilIcon, 
  TrashIcon 
} from '@heroicons/react/24/outline';

const WidgetWrapper = ({ widget, onEdit, onDelete, isSelected = false, onSelect = null }) => {
  const { orders, loading } = useOrders();
  const [showConfig, setShowConfig] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const renderWidget = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500">Loading...</p>
        </div>
      );
    }

    const commonProps = { 
      data: Array.isArray(orders) ? orders : [], 
      config: widget.config || {},
      title: widget.title 
    };

    switch (widget.type) {
      case 'kpi':
        return <KPICard {...commonProps} />;
      case 'bar':
        return <BarChartWidget {...commonProps} />;
      case 'line':
        return <LineChartWidget {...commonProps} />;
      case 'pie':
        return <PieChartWidget {...commonProps} />;
      case 'table':
        return <DataTableWidget {...commonProps} />;
      default:
        return (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">Unknown widget type</p>
          </div>
        );
    }
  };

  const handleEdit = () => {
    setShowConfig(true);
  };

  const handleSaveConfig = (updatedConfig) => {
    onEdit({ ...widget, config: updatedConfig });
    setShowConfig(false);
  };

  return (
    <>
      <div
        className={`widget-container group cursor-pointer transition-all ${
          isSelected
            ? 'ring-2 ring-blue-500 shadow-lg'
            : 'hover:ring-1 hover:ring-gray-300'
        }`}
        onClick={() => onSelect && onSelect(widget)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="drag-handle h-10 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-700 rounded-t-lg flex items-center justify-between px-3 cursor-move">
          <span className="font-medium text-sm truncate">{widget.title}</span>
          <div className={`flex gap-1 transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={handleEdit}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-blue-600"
              title="Configure"
            >
              <PencilIcon className="w-4 h-4" />
            </button>
            <button
              onClick={onDelete}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-danger"
              title="Delete"
            >
              <TrashIcon className="w-4 h-4" />
            </button>
            <div className="p-1 text-gray-400" title="Drag to move">
              <ArrowsPointingOutIcon className="w-4 h-4" />
            </div>
          </div>
        </div>
        <div className="p-3 h-[calc(100%-2.5rem)] overflow-auto">
          {renderWidget()}
        </div>
      </div>

      {showConfig && (
        <WidgetConfigPanel
          widget={widget}
          onSave={handleSaveConfig}
          onClose={() => setShowConfig(false)}
        />
      )}
    </>
  );
};

export default WidgetWrapper;