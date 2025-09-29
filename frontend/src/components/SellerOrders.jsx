// File: src/components/SellerOrders.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './navbar'; // Tamaru Navbar component import karo

const API_BASE_URL = "http://localhost:5000";

// Token sathe API call karva mate helper function
const getAuthConfig = () => {
  const token = localStorage.getItem('token');
  return { headers: token ? { Authorization: `Bearer ${token}` } : {} };
};

// Dropdown ma batavva mate status options
const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'REJECTED'];

const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/seller/orders`, getAuthConfig());
        setOrders(res.data);
      } catch (err) {
        setError("Failed to load orders. Please try again later.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Order status change ne handle karva mate function
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      // Optimistic UI: Pehla frontend par status badli do jethi fast lage
      setOrders(currentOrders =>
        currentOrders.map(o => (o.id === orderId ? { ...o, status: newStatus } : o))
      );

      // Backend par status update karva request moklo
      await axios.put(`${API_BASE_URL}/seller/orders/${orderId}/status`, { status: newStatus }, getAuthConfig());
    } catch (err) {
      // Jo backend par error aave to user ne janavo
      alert('Failed to update status. Please refresh the page and try again.');
      console.error(err);
      // Sara experience mate, ahi pacha orders fetch karavi shakay
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl">Loading your orders...</p>
      </div>
    );
  }
  
  if (error) {
    return (
       <div className="flex justify-center items-center h-screen">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">My Shop Orders</h1>
        
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">You have no orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-6 rounded-lg shadow-md transition hover:shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Order #{order.id}</h2>
                    <p className="text-sm text-gray-500">
                      Date: {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xl font-bold text-gray-800">₹{order.totalAmount.toFixed(2)}</p>
                  </div>
                </div>

                <div className="border-t border-b py-4 my-4">
                  <h3 className="font-semibold mb-2 text-gray-700">Items Ordered:</h3>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <p className="text-gray-600">{item.product.name} &times; {item.quantity}</p>
                        <p className="font-medium text-gray-700">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h3 className="font-semibold mb-2 text-gray-700">Customer Details:</h3>
                  <p className="text-sm text-gray-600"><b>Name:</b> {order.buyer.name}</p>
                  <p className="text-sm text-gray-600"><b>Shipping Address:</b> {`${order.address.street}, ${order.address.city}, ${order.address.state} - ${order.address.pincode}`}</p>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <label htmlFor={`status-${order.id}`} className="block text-sm font-medium text-gray-700">
                    Update Order Status
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className="mt-1 block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                  >
                    {STATUS_OPTIONS.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerOrders;