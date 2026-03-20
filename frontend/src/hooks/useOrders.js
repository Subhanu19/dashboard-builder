import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const useOrders = (initialFilter = 'all') => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState(initialFilter);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0
  });

  const fetchOrders = useCallback(async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/orders', {
        params: {
          filter,
          page,
          limit: pagination.limit
        }
      });
      
      setOrders(response.data.orders || response.data);
      setPagination(prev => ({
        ...prev,
        total: response.data.total || response.data.length,
        pages: response.data.pages || Math.ceil((response.data.total || response.data.length) / prev.limit),
        page
      }));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch orders');
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, [filter, pagination.limit]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const createOrder = async (orderData) => {
    try {
      const response = await api.post('/orders', orderData);
      await fetchOrders(pagination.page);
      toast.success('Order created successfully');
      return response.data;
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to create order');
      throw err;
    }
  };

  const updateOrder = async (id, orderData) => {
    try {
      const response = await api.put(`/orders/${id}`, orderData);
      await fetchOrders(pagination.page);
      toast.success('Order updated successfully');
      return response.data;
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update order');
      throw err;
    }
  };

  const deleteOrder = async (id) => {
    try {
      await api.delete(`/orders/${id}`);
      await fetchOrders(pagination.page);
      toast.success('Order deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete order');
      throw err;
    }
  };

  const bulkDeleteOrders = async (ids) => {
    try {
      await api.post('/orders/bulk-delete', { ids });
      await fetchOrders(pagination.page);
      toast.success(`${ids.length} orders deleted successfully`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete orders');
      throw err;
    }
  };

  const exportOrders = async (format = 'csv') => {
    try {
      const response = await api.get('/orders/export', {
        params: { format, filter },
        responseType: 'blob'
      });
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `orders.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success(`Orders exported as ${format.toUpperCase()}`);
    } catch (err) {
      toast.error('Failed to export orders');
    }
  };

  const getOrderById = useCallback((id) => {
    return orders.find(order => order._id === id);
  }, [orders]);

  const getOrdersByStatus = useCallback((status) => {
    return orders.filter(order => order.status === status);
  }, [orders]);

  const getOrdersByDateRange = useCallback((startDate, endDate) => {
    return orders.filter(order => {
      const orderDate = new Date(order.createdAt);
      return orderDate >= startDate && orderDate <= endDate;
    });
  }, [orders]);

  const getTotalRevenue = useCallback(() => {
    return orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
  }, [orders]);

  const getAverageOrderValue = useCallback(() => {
    if (orders.length === 0) return 0;
    return getTotalRevenue() / orders.length;
  }, [orders, getTotalRevenue]);

  const getOrdersCountByStatus = useCallback(() => {
    return orders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {});
  }, [orders]);

  const changePage = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      fetchOrders(newPage);
    }
  };

  const changeLimit = (newLimit) => {
    setPagination(prev => ({ ...prev, limit: newLimit, page: 1 }));
    fetchOrders(1);
  };

  return {
    // Data
    orders,
    loading,
    error,
    filter,
    pagination,
    
    // Actions
    setFilter,
    fetchOrders,
    createOrder,
    updateOrder,
    deleteOrder,
    bulkDeleteOrders,
    exportOrders,
    
    // Helper functions
    getOrderById,
    getOrdersByStatus,
    getOrdersByDateRange,
    getTotalRevenue,
    getAverageOrderValue,
    getOrdersCountByStatus,
    
    // Pagination
    changePage,
    changeLimit,
    
    // Refresh
    refresh: () => fetchOrders(pagination.page)
  };
};

export default useOrders;