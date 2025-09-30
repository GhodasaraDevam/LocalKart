import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Navbar from './navbar'; 
import { useNavigate ,Link} from 'react-router-dom';
const API_BASE_URL = "http://localhost:5000";

const getAuthConfig = () => {
  const token = localStorage.getItem('token');
  return { headers: token ? { Authorization: `Bearer ${token}` } : {} };
};

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'REJECTED'];

const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/seller/orders`, getAuthConfig());
      // Orders ne date pramane sort kariye
      const sortedOrders = res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setOrders(sortedOrders);
    } catch (err) {
      setError("Failed to load orders. Please try again later.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);


  // --- AHI SUDHARO KARYO CHHE ---
  const handleStatusChange = async (orderId, newStatus) => {
    // Original status save kariye, jethi error aave to revert kari shakay
    const originalOrders = [...orders];

    // Optimistic UI Update
    setOrders(currentOrders =>
      currentOrders.map(o => (o.id === orderId ? { ...o, status: newStatus } : o))
    );

    try {
      await axios.put(`${API_BASE_URL}/seller/orders/${orderId}/status`, { status: newStatus }, getAuthConfig());
      // Jo success thay to kai karvani jarur nathi, UI already updated chhe.
      
    } catch (err) {
      // Jo backend par error aave (e.g., "Not enough stock")
      const errorMessage = err.response?.data?.error || 'Failed to update status. Please try again.';
      alert(`Error: ${errorMessage}`); // Seller ne sacho error batavo
      
      // UI ne pachu juni (sachi) state par lai jao
      setOrders(originalOrders);
    }
  };
  // --- SUDHARO AHIN PURO THAYO ---


  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen"><p className="text-xl">Loading your orders...</p></div>
    );
  }
  
  if (error) {
    return (
       <div className="flex justify-center items-center h-screen"><p className="text-xl text-red-500">{error}</p></div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
 <div className="container mx-auto px-4 py-8">
                {/* --- AHI SUDHARO KARYO CHHE --- */}
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">My Shop's Active Orders</h1>
                    <Link to="/seller/order-history" className="text-blue-600 hover:underline">View Order History</Link>
                </div>
                
                {orders.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-lg shadow-md">
                        <p className="text-gray-500 text-lg">You have no active orders yet.</p>
                    </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white p-6 rounded-lg shadow-md transition hover:shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">Order #{order.id}</h2>
                    <p className="text-sm text-gray-500">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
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
                  <label htmlFor={`status-${order.id}`} className="block text-sm font-medium text-gray-700">Update Order Status</label>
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