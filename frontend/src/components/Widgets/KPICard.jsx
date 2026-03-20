import React, { useMemo } from 'react';
import { aggregateKPI, calculateTrend } from '../../utils/aggregation';
import { formatCurrency, formatNumber, formatPercentage } from '../../utils/formatters';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, MinusIcon } from '@heroicons/react/24/outline';

const METRIC_LABELS = {
  sum: 'Total',
  avg: 'Average',
  count: 'Number of',
  min: 'Minimum',
  max: 'Maximum'
};

const FIELD_LABELS = {
  totalAmount: 'Revenue',
  quantity: 'Items',
  unitPrice: 'Unit Price',
  _id: 'Orders'
};

const KPICard = ({ data, config }) => {
  const { 
    metric = 'sum', 
    field = 'totalAmount', 
    format = 'currency',
    showTrend = true,
    timeframe = 'All Time'
  } = config;

  const value = useMemo(() => {
    try {
      return aggregateKPI(data, metric, field);
    } catch (error) {
      console.error('KPI calculation error:', error);
      return 0;
    }
  }, [data, metric, field]);

  const trend = useMemo(() => {
    if (!showTrend) return null;
    try {
      return calculateTrend(data, field);
    } catch (error) {
      return null;
    }
  }, [data, field, showTrend]);

  const getFormattedValue = () => {
    if (value === null || value === undefined) return '—';
    
    switch (format) {
      case 'currency':
        return formatCurrency(value);
      case 'percentage':
        return formatPercentage(value);
      default:
        return formatNumber(value);
    }
  };

  const getTitle = () => {
    const metricLabel = METRIC_LABELS[metric] || metric;
    const fieldLabel = FIELD_LABELS[field] || field;
    return `${metricLabel} ${fieldLabel}`;
  };

  const renderTrend = () => {
    if (trend === null) return null;
    
    if (trend === 0) {
      return (
        <div className="flex items-center gap-1 text-gray-500">
          <MinusIcon className="w-4 h-4" />
          <span className="text-xs">No change</span>
        </div>
      );
    }
    
    if (trend > 0) {
      return (
        <div className="flex items-center gap-1 text-success">
          <ArrowTrendingUpIcon className="w-4 h-4" />
          <span className="text-xs font-medium">+{trend.toFixed(1)}%</span>
        </div>
      );
    }
    
    return (
      <div className="flex items-center gap-1 text-danger">
        <ArrowTrendingDownIcon className="w-4 h-4" />
        <span className="text-xs font-medium">{trend.toFixed(1)}%</span>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col justify-between">
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
          {getTitle()}
        </p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          {getFormattedValue()}
        </p>
      </div>
      
      <div className="mt-4 flex items-center justify-between">
        {renderTrend()}
        <span className="text-xs text-gray-400">{timeframe}</span>
      </div>
    </div>
  );
};

export default KPICard;