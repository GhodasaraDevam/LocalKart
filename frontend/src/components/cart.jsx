import React, { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import Navbar from './navbar';
import { useAuth } from '../context/authContext';

// 1. API URL ne ek common jagya par muki didho.
const API_BASE_URL = "http://localhost:5000";

// 2. Axios mate reusable config function banavyo, jethi code repeat na thay.
const getAuthConfig = () => {
  const token = localStorage.getItem('token');
  return {
    withCredentials: true,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  };
};

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // 3. fetchCart ne 'useCallback' ma wrap karyo. Aa user change thay tyare j re-create thase.
  const fetchCart = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/cart`, getAuthConfig());
      setCart(res.data);
    } catch (err) {
      console.error('Error fetching cart:', err.response?.data || err.message);
      setCart([]); // Error case ma cart empty kari devu saru.
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleRemove = async (itemId) => {
    try {
      // 4. Optimistic UI Update: Refetch karva ni jagya e state mathi direct item kadhi nakhyo.
      // Aathi user ne fast response male.
      const originalCart = [...cart];
      setCart(currentCart => currentCart.filter(item => item.id !== itemId));
      
      await axios.delete(`${API_BASE_URL}/cart/${itemId}`, getAuthConfig());
    } catch (err) {
      console.error('Error removing item:', err.response?.data || err.message);
      // Jo server par delete na thay to original cart pachu set kari devanu.
      fetchCart(); // Re-sync with server on failure.
      alert("Could not remove item. Please try again.");
    }
  };

  const handleCheckout = async () => {
    try {
      const placeholderAddressId = 1;
      await axios.post(
        `${API_BASE_URL}/checkout`,
        { addressId: placeholderAddressId },
        getAuthConfig()
      );
      setCart([]); // Frontend par cart clear kari didhu.
      alert("Checkout successful!");
    } catch (error) {
      console.error("Error during checkout:", error.response?.data || error);
      alert(error.response?.data?.error || "Checkout failed. Please try again.");
    }
  };

  // 5. Total calculation mate 'useMemo' no use karyo.
  // Aa cart change thase tyare j recalculate thase, anathi performance sudhre chhe.
  const total = useMemo(() =>
    cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
    [cart]
  );
  
  // 6. Conditional rendering ne vadhare clean banavyu.
  const renderContent = () => {
    if (!user) {
      return <p className="text-gray-500 text-lg text-center">Please login to view your cart</p>;
    }
    if (loading) {
      return <p className="text-gray-500 text-lg text-center">Loading...</p>;
    }
    if (cart.length === 0) {
      return (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
          <p className="text-gray-400">Add some products to get started!</p>
        </div>
      );
    }
const API_BASE_URL = "http://localhost:5000";
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                  {item.product.imageUrl ? (
                    <img src={`${API_BASE_URL}/${item.product.imageUrl}`} alt={item.product.name} className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    <div className="text-gray-400 text-2xl">📦</div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{item.product.name}</h3>
                  <p className="text-green-600 font-bold">₹{item.product.price}</p>
                  <p className="text-gray-500 text-sm">Quantity: {item.quantity}</p>
                </div>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <p className="font-bold text-lg">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition duration-300"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-md sticky top-8">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Order Summary</h3>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Items ({cart.length})</span>
                <span className="font-semibold">₹{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span className="font-semibold text-green-600">Free</span>
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg">₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition duration-300"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">My Cart</h1>
        {renderContent()}
      </div>
    </div>
  );
};

export default Cart;