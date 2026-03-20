import React, { useState } from 'react';
import { useOrders } from '../../contexts/OrderContext';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import OrderForm from './OrderForm';
import ConfirmDialog from '../Common/ConfirmDialog';
import { 
  PencilIcon, 
  TrashIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';

const OrderTable = ({ onEdit }) => {
  const { orders, loading, deleteOrder } = useOrders();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [deletingOrder, setDeletingOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(order =>
    order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.orderId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'badge-success';
      case 'Processing': return 'badge-warning';
      case 'Shipped': return 'badge-info';
      case 'Pending': return 'badge-warning';
      case 'Cancelled': return 'badge-danger';
      default: return 'badge-warning';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <ArrowPathIcon className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <>
      <div className="card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Orders</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and track all customer orders</p>
          </div>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary"
          >
            ✨ Create Order
          </button>
        </div>

        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search orders, customers, emails..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-50 dark:from-gray-700/30 dark:to-gray-700/30 border-b border-gray-200 dark:border-gray-700/50">
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Order ID</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Customer</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Product</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Qty</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Total</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Status</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Created</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
              {filteredOrders.map((order) => (
                <tr key={order._id} className="hover:bg-gradient-to-r hover:from-indigo-50/30 hover:to-purple-50/30 dark:hover:from-indigo-900/10 dark:hover:to-purple-900/10 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">{order.orderId}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{order.customerName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">{order.product}</td>
                  <td className="px-6 py-4 font-medium">{order.quantity}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{formatCurrency(order.totalAmount)}</td>
                  <td className="px-6 py-4">
                    <span className={getStatusColor(order.status)}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{formatDateTime(order.createdAt)}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(order._id)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-blue-600"
                        title="Edit Order"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeletingOrder(order)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-danger"
                        title="Delete Order"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No orders found</p>
          </div>
        )}
      </div>

      {showCreateForm && (
        <OrderForm
          onClose={() => setShowCreateForm(false)}
        />
      )}

      {deletingOrder && (
        <ConfirmDialog
          title="Delete Order"
          message={`Are you sure you want to delete order ${deletingOrder.orderId}?`}
          onConfirm={() => {
            deleteOrder(deletingOrder._id);
            setDeletingOrder(null);
          }}
          onCancel={() => setDeletingOrder(null)}
        />
      )}
    </>
  );
};

export default OrderTable;