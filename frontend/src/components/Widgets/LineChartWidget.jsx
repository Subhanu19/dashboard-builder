import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { prepareChartData } from '../../utils/aggregation';
import { formatCurrency, formatDate } from '../../utils/formatters';

const LineChartWidget = ({ data, config }) => {
  const { 
    xAxis = 'createdAt', 
    yAxis = 'totalAmount', 
    color = '#3b82f6', 
    showLabels = false 
  } = config;

  const chartData = useMemo(() => {
    if (!Array.isArray(data)) return [];
    
    if (xAxis === 'createdAt') {
      // Group by date
      const grouped = data.reduce((acc, item) => {
        const date = formatDate(item.createdAt);
        if (!acc[date]) {
          acc[date] = { name: date, value: 0, count: 0 };
        }
        acc[date].value += item[yAxis] || 0;
        acc[date].count++;
        return acc;
      }, {});
      return Object.values(grouped).sort((a, b) => 
        new Date(a.name) - new Date(b.name)
      );
    }
    return prepareChartData(data, xAxis, yAxis);
  }, [data, xAxis, yAxis]);

  const formatYAxis = (value) => {
    if (yAxis === 'totalAmount') {
      return formatCurrency(value);
    }
    return value;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-2 border border-gray-200 dark:border-gray-700 rounded shadow-lg">
          <p className="text-sm font-medium">{label}</p>
          <p className="text-sm text-primary-600">
            {yAxis === 'totalAmount' ? formatCurrency(payload[0].value) : payload[0].value}
          </p>
          {payload[0].payload.count > 1 && (
            <p className="text-xs text-gray-500">Orders: {payload[0].payload.count}</p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
        <XAxis 
          dataKey="name" 
          tick={{ fontSize: 12 }}
          angle={-45}
          textAnchor="end"
          height={60}
        />
        <YAxis 
          tick={{ fontSize: 12 }}
          tickFormatter={formatYAxis}
        />
        <Tooltip content={<CustomTooltip />} />
        {showLabels && <Legend />}
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke={color} 
          strokeWidth={2}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default LineChartWidget;