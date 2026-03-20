import React, { useState } from 'react';
import { useOrders } from '../../contexts/OrderContext';
import { PRODUCT_OPTIONS, ORDER_STATUS_OPTIONS } from '../../utils/constants';
import { XMarkIcon } from '@heroicons/react/24/outline';

const OrderForm = ({ order, onClose }) => {
  const { createOrder, updateOrder } = useOrders();
  const [formData, setFormData] = useState(order._id ? order : {
    orderId: `ORD-${Date.now()}`,
    customerName: '',
    email: '',
    product: PRODUCT_OPTIONS[0],
    quantity: 1,
    unitPrice: 99.99,
    status: 'Pending',
    createdBy: 'John Dollet'
  });
  const [errors, setErrors] = useState({});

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
    
    if (!formData.orderId?.trim()) {
      newErrors.orderId = 'Order ID is required';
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
      if (order._id) {
        await updateOrder(order._id, formData);
      } else {
        await createOrder(formData);
      }
      onClose();
    } catch (error) {
      // Error is handled by interceptor
    }
  };

  const total = formData.quantity * formData.unitPrice;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {order._id ? 'Edit Order' : 'Create New Order'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Order ID</label>
              <input
                type="text"
                name="orderId"
                value={formData.orderId}
                onChange={handleChange}
                className={`input-field ${errors.orderId ? 'border-danger' : ''}`}
                readOnly={!!order._id}
              />
              {errors.orderId && (
                <p className="mt-1 text-xs text-danger">{errors.orderId}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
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
              <label className="block text-sm font-medium mb-1">Customer Name</label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                className={`input-field ${errors.customerName ? 'border-danger' : ''}`}
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-danger">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`input-field ${errors.email ? 'border-danger' : ''}`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-danger">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Product</label>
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
              <label className="block text-sm font-medium mb-1">Created By</label>
              <input
                type="text"
                name="createdBy"
                value={formData.createdBy}
                onChange={handleChange}
                className="input-field"
                readOnly
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Quantity</label>
              <input
                type="number"
                name="quantity"
                min="1"
                value={formData.quantity}
                onChange={handleChange}
                className={`input-field ${errors.quantity ? 'border-danger' : ''}`}
              />
              {errors.quantity && (
                <p className="mt-1 text-xs text-danger">{errors.quantity}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Unit Price ($)</label>
              <input
                type="number"
                name="unitPrice"
                min="0.01"
                step="0.01"
                value={formData.unitPrice}
                onChange={handleChange}
                className={`input-field ${errors.unitPrice ? 'border-danger' : ''}`}
              />
              {errors.unitPrice && (
                <p className="mt-1 text-xs text-danger">{errors.unitPrice}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Total Amount</label>
              <input
                type="text"
                value={`$${total.toFixed(2)}`}
                className="input-field bg-gray-100 dark:bg-gray-700"
                readOnly
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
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
              {order._id ? 'Update Order' : 'Create Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderForm;