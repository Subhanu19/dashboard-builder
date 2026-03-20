import React, { useState, useMemo } from 'react';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const DataTableWidget = ({ data, config }) => {
  const { 
    columns = ['orderId', 'customerName', 'totalAmount', 'status'],
    pageSize = 5,
    fontSize = 'sm',
    headerColor = '#f3f4f6'
  } = config;

  const [currentPage, setCurrentPage] = useState(0);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const sortedData = useMemo(() => {
    if (!Array.isArray(data) || !sortConfig.key) return Array.isArray(data) ? data : [];

    return [...data].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  const paginatedData = useMemo(() => {
    const start = currentPage * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const totalPages = Math.ceil((Array.isArray(data) ? data.length : 0) / pageSize);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const formatCellValue = (column, value) => {
    if (value === undefined || value === null) return '-';
    
    switch (column) {
      case 'totalAmount':
      case 'unitPrice':
        return formatCurrency(value);
      case 'createdAt':
        return formatDateTime(value);
      default:
        return String(value);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-success/10 text-success';
      case 'Processing': return 'bg-warning/10 text-warning';
      case 'Shipped': return 'bg-info/10 text-info';
      case 'Pending': return 'bg-gray-100 text-gray-600';
      case 'Cancelled': return 'bg-danger/10 text-danger';
      default: return '';
    }
  };

  const fontSizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-auto">
        <table className={`w-full ${fontSizeClasses[fontSize]}`}>
          <thead>
            <tr style={{ backgroundColor: headerColor }}>
              {columns.map(column => (
                <th
                  key={column}
                  onClick={() => requestSort(column)}
                  className="px-3 py-2 text-left font-medium cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <div className="flex items-center gap-1">
                    {column.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    {sortConfig.key === column && (
                      <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, index) => (
              <tr key={row._id || index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                {columns.map(column => (
                  <td key={column} className="px-3 py-2">
                    {column === 'status' ? (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(row[column])}`}>
                        {row[column]}
                      </span>
                    ) : (
                      formatCellValue(column, row[column])
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.length > pageSize && (
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="text-xs text-gray-500">
            Showing {currentPage * pageSize + 1} to {Math.min((currentPage + 1) * pageSize, data.length)} of {data.length} entries
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded disabled:opacity-50"
            >
              <ChevronLeftIcon className="w-4 h-4" />
            </button>
            <span className="px-2 py-1 text-xs">
              Page {currentPage + 1} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage === totalPages - 1}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded disabled:opacity-50"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTableWidget;