import React from 'react';
import { useOrders } from '../../contexts/OrderContext';
import { DATE_FILTER_OPTIONS } from '../../utils/constants';

const DateFilter = () => {
  const { filter, setFilter } = useOrders();

  return (
    <select
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:text-white"
    >
      {DATE_FILTER_OPTIONS.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default DateFilter;