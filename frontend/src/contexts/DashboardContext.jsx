import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [widgets, setWidgets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dashboardName, setDashboardName] = useState('My Dashboard');
  const [isSaving, setIsSaving] = useState(false);

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/dashboard');
      if (response.data) {
        setWidgets(response.data.widgets || []);
        setDashboardName(response.data.name || 'My Dashboard');
      }
    } catch (err) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const saveDashboard = async () => {
    setIsSaving(true);
    try {
      await api.post('/dashboard', {
        name: dashboardName,
        widgets: widgets.map(w => ({
          ...w,
          layout: {
            x: w.layout?.x || 0,
            y: w.layout?.y || 0,
            w: w.layout?.w || 3,
            h: w.layout?.h || 2,
          }
        }))
      });
      toast.success('Dashboard saved successfully');
    } catch (err) {
      toast.error('Failed to save dashboard');
    } finally {
      setIsSaving(false);
    }
  };

  const addWidget = (type, title) => {
    const newWidget = {
      id: uuidv4(),
      type,
      title,
      layout: { x: 0, y: Infinity, w: 3, h: 2 },
      config: {},
    };
    setWidgets([...widgets, newWidget]);
    toast.success('Widget added');
  };

  const updateWidget = (id, updatedWidget) => {
    setWidgets(widgets.map(w => w.id === id ? { ...w, ...updatedWidget } : w));
  };

  const removeWidget = (id) => {
    setWidgets(widgets.filter(w => w.id !== id));
    toast.success('Widget removed');
  };

  const updateWidgetLayout = (layout) => {
    const updatedWidgets = widgets.map(widget => {
      const layoutItem = layout.find(l => l.i === widget.id);
      if (layoutItem) {
        return {
          ...widget,
          layout: {
            x: layoutItem.x,
            y: layoutItem.y,
            w: layoutItem.w,
            h: layoutItem.h,
          }
        };
      }
      return widget;
    });
    setWidgets(updatedWidgets);
  };

  const value = {
    widgets,
    loading,
    dashboardName,
    isSaving,
    setDashboardName,
    addWidget,
    updateWidget,
    removeWidget,
    updateWidgetLayout,
    saveDashboard,
    refreshDashboard: fetchDashboard,
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
};