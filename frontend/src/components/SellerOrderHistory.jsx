// File: src/pages/SellerOrderHistory.jsx (NAVI FILE)
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Navbar from '../components/navbar.jsx';
import { Link } from 'react-router-dom';

const API_BASE_URL = "http://localhost:5000";

const getAuthConfig = () => {
  // 1. localStorage mathi token medvo
  // Aapde 'token' naam vapryu hatu, e j 'token' key ahi vapro
  const token = localStorage.getItem('token');

  // 2. Jo token na male to khali object return karo
  if (!token) {
    console.error("Auth token not found in localStorage");
    return {};
  }

  // 3. Header object banavi ne return karo
  return {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  };
};

const SellerOrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // Navi API endpoint ne call karo
        const res = await axios.get(`${API_BASE_URL}/seller/orders/history`, getAuthConfig());
        setOrders(res.data);
      } catch (err) {
        setError("Failed to load order history.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <div className="flex justify-center items-center h-screen"><p>Loading History...</p></div>;
  if (error) return <div className="flex justify-center items-center h-screen"><p className="text-red-500">{error}</p></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Shop Order History</h1>
          <Link to="/seller/orders" className="text-blue-600 hover:underline">View Active Orders</Link>
        </div>
        
        {orders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <p className="text-gray-500 text-lg">You have no past orders yet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-6 rounded-lg shadow-md">
                {/* Ahi me status dropdown vagar order ni details batavi chhe */}
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900">Order #{order.id}</h2>
                        <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xl font-bold text-gray-800">₹{order.totalAmount.toFixed(2)}</p>
                        {/* Status text ma batavishu, dropdown nahi */}
                        <p className="text-sm font-semibold text-gray-600 mt-1">Status: {order.status}</p>
                    </div>
                </div>
                {/* ... baki ni order details batavvano code ... */}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerOrderHistory;