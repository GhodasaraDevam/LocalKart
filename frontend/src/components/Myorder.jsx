import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/navbar.jsx'; 
import { Link } from 'react-router-dom';

const API_BASE_URL = "http://localhost:5000";

const getAuthConfig = () => {
  const token = localStorage.getItem('token');
  return { headers: token ? { Authorization: `Bearer ${token}` } : {} };
};

const getStatusBadgeColor = (status) => {
    switch (status) {
        case 'PENDING': return 'bg-yellow-100 text-yellow-800';
        case 'CONFIRMED': return 'bg-blue-100 text-blue-800';
        case 'SHIPPED': return 'bg-indigo-100 text-indigo-800';
        case 'DELIVERED': return 'bg-green-100 text-green-800';
        case 'REJECTED':
        case 'CANCELLED': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/orders`, getAuthConfig());
        setOrders(res.data);
      } catch (err) {
        setError("Could not fetch orders. Please try again.");
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const renderContent = () => {
    if (loading) return <div className="text-center py-16"><p>Loading...</p></div>;
    if (error) return <div className="text-center py-16"><p className="text-red-500">{error}</p></div>;
    if (orders.length === 0) {
      return (
        <div className="text-center py-16 bg-white rounded-lg shadow-md">
          <p className="text-gray-500 text-lg mb-4">You haven't placed any orders yet.</p>
          <Link to="/products" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Start Shopping</Link>
        </div>
      );
    }
    return (
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-lg font-bold">Order #{order.id}</h2>
                <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                {/* Have shopName 'order.seller.shop.shopName' mathi aavshe */}
                <p className="text-sm text-gray-500">Seller: <span className="font-medium">{order.seller?.shop?.name || 'N/A'}</span></p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold">₹{order.totalAmount.toFixed(2)}</p>
                <span className={`mt-1 inline-block px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(order.status)}`}>{order.status}</span>
              </div>
            </div>
            <div className="border-t pt-4 mt-4">
              <h3 className="font-semibold mb-2">Items:</h3>
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm ml-2">
                  <p>{item.product.name} &times; {item.quantity}</p>
                  <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>
        {renderContent()}
      </main>
    </div>
  );
};

export default MyOrders;