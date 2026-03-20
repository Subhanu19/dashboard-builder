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
      <div className="card px-4 md:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center md:gap-6 mb-6">
          <div className="flex-1">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Orders</h2>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and track all customer orders</p>
          </div>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary w-full md:w-auto whitespace-nowrap"
          >
            ✨ Create Order
          </button>
        </div>

        <div className="flex gap-2 md:gap-3 mb-6">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search orders..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10 text-sm"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 md:w-5 h-4 md:h-5 text-gray-400" />
          </div>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-3">
          {filteredOrders.map((order) => (
            <div key={order._id} className="bg-gradient-to-br from-gray-50 to-gray-50 dark:from-gray-800/50 dark:to-gray-700/50 border border-gray-200 dark:border-gray-700/50 rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Order ID</p>
                  <p className="font-semibold text-indigo-600 dark:text-indigo-400 truncate">{order.orderId}</p>
                </div>
                <span className={`${getStatusColor(order.status)} text-xs flex-shrink-0`}>
                  {order.status}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Customer</p>
                  <p className="font-medium text-gray-900 dark:text-white truncate text-sm">{order.customerName}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{order.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Product</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{order.product}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 py-3 border-t border-gray-200 dark:border-gray-600">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Qty</p>
                  <p className="font-medium text-gray-900 dark:text-white">{order.quantity}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Total</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{formatCurrency(order.totalAmount)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Date</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{formatDateTime(order.createdAt).split(' ').slice(0, 1).join(' ')}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                <button
                  onClick={() => onEdit(order._id)}
                  className="flex-1 px-3 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-sm font-medium flex items-center justify-center gap-2"
                  title="Edit Order"
                >
                  <PencilIcon className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => setDeletingOrder(order)}
                  className="flex-1 px-3 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors text-sm font-medium flex items-center justify-center gap-2"
                  title="Delete Order"
                >
                  <TrashIcon className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-50 dark:from-gray-700/30 dark:to-gray-700/30 border-b border-gray-200 dark:border-gray-700/50">
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Order ID</th>
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Customer</th>
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Product</th>
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Qty</th>
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Total</th>
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Status</th>
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Created</th>
                <th className="px-4 lg:px-6 py-4 text-left font-semibold text-gray-700 dark:text-gray-300 text-xs lg:text-sm">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
              {filteredOrders.map((order) => (
                <tr key={order._id} className="hover:bg-gradient-to-r hover:from-indigo-50/30 hover:to-purple-50/30 dark:hover:from-indigo-900/10 dark:hover:to-purple-900/10 transition-colors duration-200">
                  <td className="px-4 lg:px-6 py-4">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400 text-xs lg:text-sm">{order.orderId}</span>
                  </td>
                  <td className="px-4 lg:px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-xs lg:text-sm">{order.customerName}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-xs lg:text-sm">{order.product}</td>
                  <td className="px-4 lg:px-6 py-4 font-medium text-xs lg:text-sm">{order.quantity}</td>
                  <td className="px-4 lg:px-6 py-4 font-semibold text-gray-900 dark:text-white text-xs lg:text-sm">{formatCurrency(order.totalAmount)}</td>
                  <td className="px-4 lg:px-6 py-4">
                    <span className={`${getStatusColor(order.status)} text-xs`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-4 text-gray-600 dark:text-gray-400 text-xs">{formatDateTime(order.createdAt).split(' ').slice(0, 1).join(' ')}</td>
                  <td className="px-4 lg:px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(order._id)}
                        className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-blue-600"
                        title="Edit Order"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeletingOrder(order)}
                        className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-red-600"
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