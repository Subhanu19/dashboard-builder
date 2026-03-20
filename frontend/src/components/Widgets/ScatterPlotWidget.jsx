import React, { useMemo } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../../utils/formatters';

const ScatterPlotWidget = ({ data, config }) => {
  const { 
    xAxis = 'quantity', 
    yAxis = 'totalAmount', 
    color = '#f59e0b', 
    showLabels = false 
  } = config;

  const chartData = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return [];
    
    return data.map(item => ({
      x: parseFloat(item[xAxis]) || 0,
      y: parseFloat(item[yAxis]) || 0,
      name: item.product || item.status || 'Item',
    })).filter(point => !isNaN(point.x) && !isNaN(point.y));
  }, [data, xAxis, yAxis]);

  const formatValue = (value, axis) => {
    if (axis === 'totalAmount' || axis === 'unitPrice') {
      return formatCurrency(value);
    }
    return value;
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const point = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-3 border border-gray-200 dark:border-gray-700 rounded shadow-lg">
          <p className="text-sm font-medium">{point.name}</p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {xAxis}: {formatValue(point.x, xAxis)}
          </p>
          <p className="text-sm text-amber-600">
            {yAxis}: {formatValue(point.y, yAxis)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
        <XAxis 
          type="number" 
          dataKey="x" 
          name={xAxis}
          tick={{ fontSize: 12 }}
        />
        <YAxis 
          type="number" 
          dataKey="y" 
          name={yAxis}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => formatValue(value, yAxis)}
        />
        <Tooltip content={<CustomTooltip />} />
        {showLabels && <Legend />}
        <Scatter 
          name={yAxis} 
          data={chartData} 
          fill={color}
          opacity={0.7}
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
};

export default ScatterPlotWidget;
