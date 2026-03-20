import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const OrderContext = createContext();

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/orders?filter=${filter}`);
      setOrders(response.data.orders || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch orders');
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const createOrder = async (orderData) => {
    try {
      const response = await api.post('/orders', orderData);
      await fetchOrders();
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
      await fetchOrders();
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
      await fetchOrders();
      toast.success('Order deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete order');
      throw err;
    }
  };

  const value = {
    orders,
    loading,
    error,
    filter,
    setFilter,
    createOrder,
    updateOrder,
    deleteOrder,
    refreshOrders: fetchOrders,
  };

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
};