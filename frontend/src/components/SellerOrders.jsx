import React, { useEffect, useState } from "react";
import axios from "axios";

const SellerOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    axios.get("/api/seller/orders", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
    .then(res => setOrders(res.data))
    .catch(err => console.error(err));
  };

  const handleStatusChange = (orderItemId, status) => {
    axios.put(`/api/seller/orders/${orderItemId}/status`, { status }, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
    .then(() => fetchOrders())
    .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Seller Orders</h1>
      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="border p-4 mb-2 rounded">
            <p className="font-semibold">{order.product.name}</p>
            <p>Quantity: {order.quantity}</p>
            <p>Buyer: {order.order.user.name}</p>
            <p>Current Status: {order.status}</p>

            <select
              value={order.status}
              onChange={(e) => handleStatusChange(order.id, e.target.value)}
              className="border rounded px-2 py-1 mt-2"
            >
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
};

export default SellerOrders;
