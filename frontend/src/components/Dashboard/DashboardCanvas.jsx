import React, { useState, useEffect } from 'react';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { useDashboard } from '../../contexts/DashboardContext';
import WidgetWrapper from './WidgetWrapper';
import { SparklesIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const DashboardCanvas = ({ onConfigureClick, isEditMode = false, onWidgetSelect = null }) => {
  const { widgets, updateWidgetLayout, updateWidget, removeWidget, addWidget } = useDashboard();
  const [dragOver, setDragOver] = useState(false);
  const [selectedWidgetId, setSelectedWidgetId] = useState(null);
  const [gridCols, setGridCols] = useState(12);
  const [containerWidth, setContainerWidth] = useState(1200);

  // Calculate responsive grid layout
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        // Mobile: 4 columns
        setGridCols(4);
      } else if (width < 1024) {
        // Tablet: 8 columns
        setGridCols(8);
      } else {
        // Desktop: 12 columns
        setGridCols(12);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const onLayoutChange = (layout) => {
    updateWidgetLayout(layout);
  };

  const onResizeStop = (layout, oldItem, newItem) => {
    const widget = widgets.find(w => w.id === newItem.i);
    if (widget) {
      updateWidget(widget.id, {
        ...widget,
        layout: {
          x: newItem.x,
          y: newItem.y,
          w: newItem.w,
          h: newItem.h,
        }
      });
    }
  };

  const onDragStop = (layout, oldItem, newItem) => {
    const widget = widgets.find(w => w.id === newItem.i);
    if (widget) {
      updateWidget(widget.id, {
        ...widget,
        layout: {
          x: newItem.x,
          y: newItem.y,
          w: newItem.w,
          h: newItem.h,
        }
      });
    }
  };

  const handleEditWidget = (widget) => {
    setSelectedWidgetId(widget.id);
    if (onWidgetSelect) {
      onWidgetSelect(widget);
    }
  };

  const handleDeleteWidget = (widgetId) => {
    removeWidget(widgetId);
    setSelectedWidgetId(null);
    if (onWidgetSelect) {
      onWidgetSelect(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    try {
      const widgetData = e.dataTransfer.getData('widgetType');
      const widget = JSON.parse(widgetData);
      addWidget(widget.type, widget.title);
    } catch (error) {
      console.error('Error dropping widget:', error);
    }
  };

  return (
    <div
      className={`dashboard-canvas rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8 border-2 transition-all duration-300 ${
        dragOver
          ? 'border-indigo-400 dark:border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 shadow-lg-soft'
          : 'border-transparent dark:border-gray-700/50 bg-white/80 dark:bg-gray-800/50 backdrop-blur'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {widgets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 md:py-20">
          {/* Floating Icons Animation */}
          <div className="relative w-24 md:w-32 h-24 md:h-32 mb-6 md:mb-8 flex items-center justify-center">
            <div className="absolute w-24 md:w-32 h-24 md:h-32 bg-gradient-to-br from-indigo-600/5 to-purple-600/5 rounded-full animate-pulse"></div>
            <div className="relative z-10 flex items-center justify-center">
              <SparklesIcon className="w-12 md:w-16 h-12 md:h-16 text-gradient animate-float" />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gradient mb-2 md:mb-3 text-center px-4">
            Start Building Your Dashboard
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 text-center text-sm md:text-lg max-w-md mb-6 md:mb-8 px-4">
            Drag widgets from the library to create your custom analytics dashboard
          </p>

          <div className="flex flex-col sm:flex-row gap-3 px-4">
            <button className="btn-secondary hover:brightness-110">
              <div className="flex items-center gap-2">
                <span>📖 View Tutorial</span>
              </div>
            </button>
            <button onClick={onConfigureClick} className="btn-primary flex items-center gap-2 whitespace-nowrap">
              <span>📦 Configure Now</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>

          {/* Info Cards */}
          <div className="mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 w-full max-w-2xl px-4">
            <div className="card text-center hover:shadow-lg-soft hover:-translate-y-1 transition-all duration-300">
              <div className="text-2xl md:text-3xl mb-2">🎯</div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Drag & Drop</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Easy widget placement</p>
            </div>
            <div className="card text-center hover:shadow-lg-soft hover:-translate-y-1 transition-all duration-300">
              <div className="text-2xl md:text-3xl mb-2">📊</div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">5 Widgets</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Charts, KPIs & Tables</p>
            </div>
            <div className="card text-center hover:shadow-lg-soft hover:-translate-y-1 transition-all duration-300">
              <div className="text-2xl md:text-3xl mb-2">💾</div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Auto-Save</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Your layout is safe</p>
            </div>
          </div>
        </div>
      ) : (
        <GridLayout
          className="layout"
          layout={widgets.map(w => ({
            i: w.id,
            x: w.layout?.x || 0,
            y: w.layout?.y || 0,
            w: w.layout?.w || 3,
            h: w.layout?.h || 2,
          }))}
          cols={gridCols}
          rowHeight={100}
          width={containerWidth}
          onLayoutChange={onLayoutChange}
          onResizeStop={onResizeStop}
          onDragStop={onDragStop}
          draggableHandle=".drag-handle"
          isResizable={true}
          isDraggable={true}
          useCSSTransforms={true}
          margin={[12, 12]}
          containerPadding={[0, 0]}
          compactType="vertical"
        >
          {widgets.map((widget) => (
            <div key={widget.id}>
              <WidgetWrapper
                widget={widget}
                isSelected={selectedWidgetId === widget.id}
                onSelect={handleEditWidget}
                onEdit={() => handleEditWidget(widget)}
                onDelete={() => handleDeleteWidget(widget.id)}
              />
            </div>
          ))}
        </GridLayout>
      )}
    </div>
  );
};

export default DashboardCanvas;