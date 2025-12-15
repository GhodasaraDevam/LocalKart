import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/navbar.jsx';
import { Link } from 'react-router-dom';
import { BASE_URL } from "../components/helper"; // <-- HELPER IMPORT KARYU

// Hardcoded API_BASE_URL hatavi didhu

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
        // FIX: BASE_URL use karyu
        const res = await axios.get(`${BASE_URL}/orders`, getAuthConfig());
        const sortedOrders = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setOrders(sortedOrders);
      } catch (err) {
        setError("Could not fetch orders. Please try again.");
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) {
        return;
    }

    try {
        setOrders(currentOrders =>
            currentOrders.map(o =>
                o.id === orderId ? { ...o, status: 'CANCELLED' } : o
            )
        );
        
        // FIX: BASE_URL use karyu cancel request mate
        await axios.put(`${BASE_URL}/orders/${orderId}/cancel`, {}, getAuthConfig());

    } catch (err) {
        alert(err.response?.data?.error || "Failed to cancel order.");
        console.error("Error cancelling order:", err);
    }
  };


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
          <div key={order.id} className="bg-white p-6 rounded-lg shadow-md transition-all hover:shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-lg font-bold text-gray-800">Order #{order.id}</h2>
                <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                <p className="text-sm text-gray-500">Seller: <span className="font-medium text-gray-700">{order.seller?.shop?.name || 'N/A'}</span></p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-gray-900">₹{order.totalAmount.toFixed(2)}</p>
                <span className={`mt-1 inline-block px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor(order.status)}`}>{order.status}</span>
              </div>
            </div>
            <div className="border-t pt-4 mt-4">
              <h3 className="font-semibold mb-2 text-gray-700">Items:</h3>
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm ml-2 text-gray-600">
                  <p>{item.product.name} &times; {item.quantity}</p>
                  <p>₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mt-4 text-right">
                {['PENDING', 'CONFIRMED'].includes(order.status) && (
                    <button 
                        onClick={() => handleCancelOrder(order.id)}
                        className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-colors"
                    >
                        Cancel Order
                    </button>
                )}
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
       <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">My Active Orders</h1>
            <Link to="/order-history" className="text-blue-600 hover:underline">View Order History</Link>
        </div>
        {renderContent()}
      </main>
    </div>
  );
};

export default MyOrders;