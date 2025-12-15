// File: src/components/Checkout.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './navbar';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from "../components/helper"; // <-- HELPER IMPORT KARYU

// Hardcoded API_BASE_URL hatavi didhu

const getAuthConfig = () => {
  const token = localStorage.getItem('token');
  return { headers: token ? { Authorization: `Bearer ${token}` } : {} };
};

const Checkout = () => {
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({ street: '', city: '', state: '', pincode: '', country: 'India' });
  const navigate = useNavigate();

  const fetchAddresses = async () => {
    try {
      // FIX: BASE_URL use karyu
      const res = await axios.get(`${BASE_URL}/addresses`, getAuthConfig());
      setAddresses(res.data);
      if (res.data.length > 0 && !selectedAddressId) {
        setSelectedAddressId(res.data[0].id);
      }
    } catch (error) {
      console.error("Failed to fetch addresses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      // FIX: BASE_URL use karyu
      const res = await axios.post(`${BASE_URL}/address`, newAddress, getAuthConfig());
      setAddresses([...addresses, res.data]);
      setSelectedAddressId(res.data.id);
      setNewAddress({ street: '', city: '', state: '', pincode: '', country: 'India' });
      setShowAddForm(false);
    } catch (error) {
      alert("Failed to add new address.");
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      alert("Please select or add a shipping address.");
      return;
    }
   
    try {
      // FIX: BASE_URL use karyu
      await axios.post(`${BASE_URL}/checkout`, { addressId: selectedAddressId }, getAuthConfig());
      alert("Order placed successfully! 🎉");

      navigate('/my-orders');

    } catch (error) {
      alert(error.response?.data?.error || "Could not place order.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Confirm Your Order</h1>
        
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-4">1. Shipping Address</h2>
          {loading ? <p>Loading addresses...</p> : (
            <div className="space-y-3">
              {addresses.map((addr) => (
                <div key={addr.id} onClick={() => setSelectedAddressId(addr.id)} className={`p-4 border rounded-lg cursor-pointer transition ${selectedAddressId === addr.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-400'}`}>
                  <p className="font-semibold">{addr.street}, {addr.city}</p>
                  <p className="text-sm text-gray-600">{addr.state} - {addr.pincode}</p>
                </div>
              ))}
              {addresses.length === 0 && <p className="text-gray-500">You have no saved addresses.</p>}
            </div>
          )}
          
          <button onClick={() => setShowAddForm(!showAddForm)} className="text-blue-600 mt-4 font-semibold">
            {showAddForm ? 'Cancel' : '+ Add New Address'}
          </button>

          {showAddForm && (
            <form onSubmit={handleAddAddress} className="mt-4 space-y-3 border-t pt-4">
              <input value={newAddress.street} onChange={e => setNewAddress({...newAddress, street: e.target.value})} placeholder="Street Address" className="w-full p-2 border rounded" required />
              <div className="grid grid-cols-2 gap-3">
                <input value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} placeholder="City" className="w-full p-2 border rounded" required />
                <input value={newAddress.pincode} onChange={e => setNewAddress({...newAddress, pincode: e.target.value})} placeholder="Pincode" className="w-full p-2 border rounded" required />
              </div>
               <div className="grid grid-cols-2 gap-3">
                 <input value={newAddress.state} onChange={e => setNewAddress({...newAddress, state: e.target.value})} placeholder="State" className="w-full p-2 border rounded" required />
                 <input value={newAddress.country} onChange={e => setNewAddress({...newAddress, country: e.target.value})} placeholder="Country" className="w-full p-2 border rounded" required />
              </div>
              <button type="submit" className="w-full bg-gray-700 text-white p-2 rounded hover:bg-gray-800">Save Address</button>
            </form>
          )}

          <div className="mt-8 border-t pt-6">
            <h2 className="text-xl font-bold mb-4">2. Place Your Order</h2>
            <button
              onClick={handlePlaceOrder}
              disabled={!selectedAddressId || loading}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold transition hover:bg-green-700 disabled:bg-gray-400"
            >
              Confirm and Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;