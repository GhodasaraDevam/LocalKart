// File: src/pages/OrderHistory.jsx (UPDATED)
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
        case 'DELIVERED': return 'bg-green-100 text-green-800';
        case 'REJECTED':
        case 'CANCELLED': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    const fetchOrderHistory = async () => {
      try {
        // FIX: BASE_URL use karyu
        const res = await axios.get(`${BASE_URL}/orders/history`, getAuthConfig());
        setOrders(res.data);
      } catch (err) {
        setError("Could not fetch order history.");
        console.error("Error fetching order history:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrderHistory();
  }, []);

 const handleDownloadInvoice = async (orderId) => {
    setDownloadingId(orderId); 
    setError(null); 
    
    try {
      const token = localStorage.getItem('token'); 

      if (!token) {
        setError("User not authenticated. Please log in again.");
        setDownloadingId(null);
        return; 
      }

      const config = {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        responseType: 'blob', 
      };

      // FIX: BASE_URL use karyu
      const response = await axios.get(
        `${BASE_URL}/invoices/${orderId}`,
        config 
      );

      const file = new Blob([response.data], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(file);

      const link = document.createElement('a');
      link.href = fileURL;
      link.setAttribute('download', `invoice-${orderId}.pdf`); 
      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      URL.revokeObjectURL(fileURL);

    } catch (err) {
      if (err.response && err.response.status === 403) {
        setError("You don't have permission to download this invoice.");
      } else {
        setError("Could not download invoice. Please try again.");
      }
      console.error("Error downloading invoice:", err);
    } finally {
      setDownloadingId(null); 
    }
  };


  const renderContent = () => {
    if (loading) return <div className="text-center py-16"><p>Loading History...</p></div>;
    
    if (orders.length === 0) {
      return (
        <div className="text-center py-16 bg-white rounded-lg shadow-md">
          <p className="text-gray-500 text-lg mb-4">You have no past orders.</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white p-6 rounded-lg shadow-md">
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
            
            <div className="text-right mt-4">
                <button 
                    onClick={() => handleDownloadInvoice(order.id)}
                    disabled={downloadingId === order.id}
                    className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:bg-gray-400"
                >
                    {downloadingId === order.id ? 'Downloading...' : 'Download Invoice'}
                </button>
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
            <h1 className="text-3xl font-bold text-gray-800">My Order History</h1>
            <Link to="/my-orders" className="text-blue-600 hover:underline">View Active Orders</Link>
        </div>
        
        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        {renderContent()}
      </main>
    </div>
  );
};

export default OrderHistory;