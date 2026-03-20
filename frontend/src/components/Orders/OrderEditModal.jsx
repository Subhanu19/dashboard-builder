import React, { useState, useEffect } from 'react';
import { useOrders } from '../../contexts/OrderContext';
import { PRODUCT_OPTIONS, ORDER_STATUS_OPTIONS } from '../../utils/constants';
import { XMarkIcon } from '@heroicons/react/24/outline';

const OrderEditModal = ({ orderId, onClose }) => {
  const { orders, updateOrder } = useOrders();
  const [formData, setFormData] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Find the order to edit
    const orderToEdit = orders.find(o => o._id === orderId);
    if (orderToEdit) {
      setFormData(orderToEdit);
    }
    setLoading(false);
  }, [orderId, orders]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.customerName?.trim()) {
      newErrors.customerName = 'Customer name is required';
    }
    
    if (!formData.email?.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.quantity || formData.quantity < 1) {
      newErrors.quantity = 'Quantity must be at least 1';
    }
    
    if (!formData.unitPrice || formData.unitPrice <= 0) {
      newErrors.unitPrice = 'Unit price must be greater than 0';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await updateOrder(orderId, formData);
      onClose();
    } catch (error) {
      // Error is handled by interceptor
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
          <p className="text-danger mb-4">Order not found</p>
          <button onClick={onClose} className="btn-primary">Close</button>
        </div>
      </div>
    );
  }

  const total = formData.quantity * formData.unitPrice;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass-card w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl">
        {/* Header */}
        <div className="sticky top-0 glass px-8 py-6 flex justify-between items-center border-b border-white/20 dark:border-gray-700/50 rounded-t-3xl">
          <div>
            <h2 className="text-2xl font-bold text-gradient">Edit Order</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Order #{formData.orderId}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Section 1: Order Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              Order Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Order ID</label>
                <input
                  type="text"
                  value={formData.orderId}
                  className="input-field bg-gray-50 dark:bg-gray-900/50 cursor-not-allowed"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="input-field"
                >
                  {ORDER_STATUS_OPTIONS.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Created By</label>
                <input
                  type="text"
                  value={formData.createdBy}
                  className="input-field bg-gray-50 dark:bg-gray-900/50 cursor-not-allowed"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Created At</label>
                <input
                  type="text"
                  value={new Date(formData.createdAt).toLocaleString()}
                  className="input-field bg-gray-50 dark:bg-gray-900/50 cursor-not-allowed"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>

          {/* Section 2: Customer Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">👤</span>
              Customer Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Customer Name *</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  className={`input-field ${errors.customerName ? 'border-red-500' : ''}`}
                  placeholder="Enter customer name"
                />
                {errors.customerName && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="customer@example.com"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">{errors.email}</p>
                )}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>

          {/* Section 3: Product Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="text-2xl">📦</span>
              Product & Order Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Product</label>
                <select
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="input-field"
                >
                  {PRODUCT_OPTIONS.map(product => (
                    <option key={product} value={product}>{product}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Quantity *</label>
                <input
                  type="number"
                  name="quantity"
                  min="1"
                  value={formData.quantity}
                  onChange={handleChange}
                  className={`input-field ${errors.quantity ? 'border-red-500' : ''}`}
                  placeholder="1"
                />
                {errors.quantity && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">{errors.quantity}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Unit Price ($) *</label>
                <input
                  type="number"
                  name="unitPrice"
                  min="0.01"
                  step="0.01"
                  value={formData.unitPrice}
                  onChange={handleChange}
                  className={`input-field ${errors.unitPrice ? 'border-red-500' : ''}`}
                  placeholder="0.00"
                />
                {errors.unitPrice && (
                  <p className="mt-1.5 text-xs font-medium text-red-500">{errors.unitPrice}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Total Amount</label>
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl px-4 py-3 border border-indigo-200/50 dark:border-indigo-700/30 flex items-center">
                  <span className="text-2xl font-bold text-gradient">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700/50">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
            >
              Update Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderEditModal;