export const aggregateKPI = (data, metric, field) => {
  // Ensure data is an array
  if (!Array.isArray(data) || data.length === 0) return 0;

  switch (metric) {
    case 'sum':
      return data.reduce((acc, item) => acc + (item[field] || 0), 0);
    case 'avg':
      return data.reduce((acc, item) => acc + (item[field] || 0), 0) / data.length;
    case 'count':
      return data.length;
    case 'min':
      return Math.min(...data.map(item => item[field] || 0));
    case 'max':
      return Math.max(...data.map(item => item[field] || 0));
    default:
      return 0;
  }
};

export const groupByField = (data, field) => {
  if (!Array.isArray(data)) return {};
  
  return data.reduce((acc, item) => {
    const key = item[field] || 'Unknown';
    if (!acc[key]) {
      acc[key] = {
        key,
        count: 0,
        totalAmount: 0,
        items: [],
      };
    }
    acc[key].count++;
    acc[key].totalAmount += item.totalAmount || 0;
    acc[key].items.push(item);
    return acc;
  }, {});
};

export const prepareChartData = (data, groupBy, valueField) => {
  if (!Array.isArray(data)) return [];
  
  const grouped = groupByField(data, groupBy);
  return Object.values(grouped).map(group => ({
    name: group.key,
    value: group[valueField] || group.count,
    count: group.count,
    totalAmount: group.totalAmount,
  }));
};

export const calculateTrend = (data, field) => {
  if (!Array.isArray(data) || data.length < 2) return 0;
  
  const sorted = [...data].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  const first = sorted[0][field] || 0;
  const last = sorted[sorted.length - 1][field] || 0;
  
  if (first === 0) return 0;
  return ((last - first) / first) * 100;
};