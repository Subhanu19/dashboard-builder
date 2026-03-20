import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { prepareChartData } from '../../utils/aggregation';
import { formatCurrency, formatDate } from '../../utils/formatters';

const AreaChartWidget = ({ data, config }) => {
  const { 
    xAxis = 'createdAt', 
    yAxis = 'totalAmount', 
    color = '#10b981', 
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
          <p className="text-sm text-emerald-600">
            {yAxis === 'totalAmount' ? formatCurrency(payload[0].value) : payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
        <defs>
          <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.8}/>
            <stop offset="95%" stopColor={color} stopOpacity={0}/>
          </linearGradient>
        </defs>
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
        <Area 
          type="monotone" 
          dataKey="value" 
          stroke={color}
          fillOpacity={1}
          fill="url(#colorArea)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default AreaChartWidget;
