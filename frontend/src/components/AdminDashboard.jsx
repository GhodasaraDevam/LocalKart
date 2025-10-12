// src/pages/AdminDashboard.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, icon }) => (
    <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px 0 rgba(0,0,0,0.05)', flex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: '2.5em', marginBottom: '10px' }}>{icon}</div>
        <div style={{ fontSize: '1.5em', fontWeight: 'bold' }}>{value}</div>
        <div style={{ color: '#718096' }}>{title}</div>
    </div>
);



const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [userSearch, setUserSearch] = useState('');
    const [productSearch, setProductSearch] = useState('');
    const [orderSearch, setOrderSearch] = useState('');

    const [categories, setCategories] = useState([]);
        const navigate = useNavigate(); // <-- NAVIGATE MATE HOOK
    const { logout, user } = useAuth(); 

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, productsRes, ordersRes, statsRes,categoriesRes] = await Promise.all([
                    axios.get('http://localhost:5000/admin/users', { withCredentials: true }),
                    axios.get('http://localhost:5000/admin/products', { withCredentials: true }),
                    axios.get('http://localhost:5000/admin/orders', { withCredentials: true }),
                    axios.get('http://localhost:5000/admin/stats', { withCredentials: true }),
                    axios.get('http://localhost:5000/admin/categories', { withCredentials: true })
                ]);
                
                setUsers(usersRes.data);
                setProducts(productsRes.data);
                setOrders(ordersRes.data);
                setStats(statsRes.data);
                setCategories(categoriesRes.data);

            } catch (err) {
                setError('Failed to fetch data. You might not have access.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);


    const handleLogout = async () => {
      try {
        await axios.post('http://localhost:5000/logout', {}, { withCredentials: true });
        logout(); // Context mathi user state clear karo
        navigate('/login'); // Login page par redirect karo
      } catch (err) {
        console.error("Logout failed:", err);
        alert("Logout failed. Please try again.");
      }
    };
    const handleDeleteUser = async (userId) => { /* ... code ... */ };
    const handleDeleteProduct = async (productId) => { /* ... code ... */ };
    const handleUpdateOrderStatus = async (orderId, newStatus) => { /* ... code ... */ };

    if (loading) return <div style={{ padding: '50px' }}><h1>Loading Admin Data...</h1></div>;
    if (error) return <div style={{ padding: '50px' }}><p style={{ color: 'red' }}>{error}</p></div>;

    const backendUrl = 'http://localhost:5000';
    const orderStatuses = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'REJECTED'];

    // ================== SUDHARELI SEARCH LOGIC (CRASH FIX) ==================
    const filteredUsers = users.filter(user =>
        (user.name?.toLowerCase() || '').includes(userSearch.toLowerCase()) ||
        (user.email?.toLowerCase() || '').includes(userSearch.toLowerCase())
    );

    const filteredProducts = products.filter(product =>
        (product.name?.toLowerCase() || '').includes(productSearch.toLowerCase()) ||
        (product.shop?.owner?.name?.toLowerCase() || '').includes(productSearch.toLowerCase())
    );

    const filteredOrders = orders.filter(order =>
        (order.id?.toString() || '').includes(orderSearch.toLowerCase()) ||
        (order.buyer?.name?.toLowerCase() || '').includes(orderSearch.toLowerCase()) ||
        (order.seller?.name?.toLowerCase() || '').includes(orderSearch.toLowerCase())
    );
    // =========================================================================

    return (
        <div style={{ padding: '20px 50px', backgroundColor: '#f9fafb' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '20px', borderBottom: '2px solid #e2e8f0' }}>
                <h1 style={{ margin: 0 }}>Welcome, {user?.name || 'Admin'}!</h1>
                <button onClick={handleLogout} style={{ padding: '8px 16px', fontSize: '1em', backgroundColor: '#c53030', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Logout
                </button>
            </div>
            
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
              {stats && (
                <>
                  <StatCard title="Total Users" value={stats.totalUsers} icon="👥" />
                  <StatCard title="Total Products" value={stats.totalProducts} icon="📦" />
                  <StatCard title="Total Orders" value={stats.totalOrders} icon="🛒" />
                  <StatCard title="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} icon="💰" />
                </>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 2.5fr', gap: '30px' }}>
                
                {/* CATEGORIES COLUMN (NAVO SECTION) */}
                <div>
                    <h2 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>Categories ({categories.length})</h2>
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0, maxHeight: '80vh', overflowY: 'auto' }}>
                        {categories.map(category => {
                            const imagePath = category.imageUrl ? category.imageUrl.replace(/\\/g, '/') : '';
                            const fullImageUrl = imagePath ? `${backendUrl}/${imagePath}` : 'https://via.placeholder.com/150';
                            return (
                                <li key={category.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px', marginBottom: '10px', backgroundColor: '#fff', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <img src={fullImageUrl} alt={category.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%' }} />
                                    <strong style={{ fontSize: '1.1em' }}>{category.name}</strong>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* USERS COLUMN */}
                <div>
                    <h2 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>All Users ({filteredUsers.length})</h2>
                    <input type="text" placeholder="Search by name or email..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc' }} />
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0, maxHeight: '75vh', overflowY: 'auto' }}>
                        {filteredUsers.map(user => (
                            <li key={user.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', marginBottom: '12px', backgroundColor: '#fff', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                                <strong>{user.name}</strong> <br />
                                <small style={{ color: '#718096' }}>{user.email}</small> <br />
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                                    <span style={{ fontWeight: 'bold', fontSize: '0.8em', color: user.role === 'ADMIN' ? '#c53030' : '#2b6cb0', backgroundColor: user.role === 'ADMIN' ? '#fed7d7' : '#ebf8ff', padding: '2px 6px', borderRadius: '8px' }}>
                                        {user.role}
                                    </span>
                                    {user.role !== 'ADMIN' && (
                                        <button onClick={() => handleDeleteUser(user.id)} style={{ backgroundColor: '#fff0f0', color: '#c53030', border: '1px solid #f56565', padding: '2px 8px', borderRadius: '5px', fontSize: '0.8em', cursor: 'pointer' }}>
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* PRODUCTS COLUMN */}
                <div>
                    <h2 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>All Products ({filteredProducts.length})</h2>
                    <input type="text" placeholder="Search by product or seller..." value={productSearch} onChange={(e) => setProductSearch(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc' }} />
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0, maxHeight: '75vh', overflowY: 'auto' }}>
                        {filteredProducts.map(product => {
                            const imagePath = product.imageUrl ? product.imageUrl.replace(/\\/g, '/') : '';
                            const fullImageUrl = imagePath ? `${backendUrl}/${imagePath}` : 'https://via.placeholder.com/150';
                            return (
                                <li key={product.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px', marginBottom: '12px', backgroundColor: '#fff', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <img src={fullImageUrl} alt={product.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px' }} />
                                        <div style={{ flexGrow: 1 }}>
                                            <h4 style={{ margin: 0, marginBottom: '5px' }}>{product.name}</h4>
                                            <p style={{ margin: '0 0 5px 0', fontWeight: 'bold' }}>₹{product.price}</p>
                                            <p style={{ margin: 0, fontSize: '0.9em', color: '#4a5568' }}>
                                                <strong>Seller:</strong> {product.shop?.owner?.name || 'N/A'}
                                            </p>
                                        </div>
                                        <button onClick={() => handleDeleteProduct(product.id)} style={{ backgroundColor: '#fff0f0', color: '#c53030', border: '1px solid #f56565', padding: '4px 8px', borderRadius: '5px', fontSize: '0.8em', cursor: 'pointer', alignSelf: 'flex-start' }}>
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* ORDERS COLUMN */}
                <div>
                    <h2 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>All Orders ({filteredOrders.length})</h2>
                    <input type="text" placeholder="Search by ID, Buyer, or Seller..." value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} style={{ width: '100%', padding: '8px', marginBottom: '15px', borderRadius: '5px', border: '1px solid #ccc' }} />
                    <ul style={{ listStyleType: 'none', padding: 0, margin: 0, maxHeight: '75vh', overflowY: 'auto' }}>
                        {filteredOrders.map(order => (
                            <li key={order.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '15px', marginBottom: '15px', backgroundColor: '#fff', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                                {/* ... Order list item no badho code jem hato em j ... */}
                                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '10px' }}>
                                    <div><strong style={{ fontSize: '1.1em' }}>Order #{order.id}</strong></div>
                                    <strong style={{ fontSize: '1.2em' }}>₹{order.totalAmount}</strong>
                                </div>
                                <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
                                    <label htmlFor={`status-${order.id}`} style={{ fontWeight: 'bold', marginRight: '10px', fontSize: '0.9em' }}>Status:</label>
                                    <select id={`status-${order.id}`} value={order.status} onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)} style={{ padding: '5px', borderRadius: '5px', border: '1px solid #ccc', backgroundColor: '#f8f9fa', cursor: 'pointer' }}>
                                        {orderStatuses.map(status => (<option key={status} value={status}>{status}</option>))}
                                    </select>
                                </div>
                                <div style={{ fontSize: '0.9em', color: '#4a5568', marginBottom: '12px' }}>
                                    <p style={{ margin: '4px 0' }}><strong>Buyer:</strong> {order.buyer.name} ({order.buyer.email})</p>
                                    <p style={{ margin: '4px 0' }}><strong>Seller:</strong> {order.seller.name} ({order.seller.email})</p>
                                    <p style={{ margin: '4px 0' }}><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                                </div>
                                <div>
                                    <h5 style={{ margin: '0 0 8px 0', borderTop: '1px solid #eee', paddingTop: '10px', color: '#1a202c' }}>Items in this order:</h5>
                                    {order.items.map(item => {
                                        const imagePath = item.product.imageUrl ? item.product.imageUrl.replace(/\\/g, '/') : '';
                                        const fullImageUrl = imagePath ? `${backendUrl}/${imagePath}` : 'https://via.placeholder.com/150';
                                        return (
                                            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                                                <img src={fullImageUrl} alt={item.product.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }}/>
                                                <span>{item.product.name} (Qty: {item.quantity})</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;