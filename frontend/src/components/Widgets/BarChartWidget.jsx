import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { prepareChartData } from '../../utils/aggregation';
import { formatCurrency } from '../../utils/formatters';

const BarChartWidget = ({ data, config }) => {
  const { 
    xAxis = 'product', 
    yAxis = 'totalAmount', 
    color = '#3b82f6', 
    showLabels = false 
  } = config;

  const chartData = useMemo(() => {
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
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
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
        <Bar 
          dataKey="value" 
          fill={color} 
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BarChartWidget;