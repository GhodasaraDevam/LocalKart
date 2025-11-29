import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, icon }) => (
    <div className="stat-card">
        <div className="stat-icon">{icon}</div>
        <div className="stat-value">{value}</div>
        <div className="stat-title">{title}</div>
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

    // Inject component-scoped styles once
    useEffect(() => {
        if (document.getElementById('admin-dashboard-styles-v2')) return;
        const css = `
            :root{
              --bg-1: linear-gradient(120deg,#f6f9ff 0%, #f3f7ff 40%, #eef6ff 100%);
              --card:#ffffff;--muted:#6b7280;--accent:#2563eb;--danger:#dc2626;--glass: rgba(255,255,255,0.65);
              --glass-2: rgba(255,255,255,0.5);
              --card-shadow: 0 10px 30px rgba(2,6,23,0.08);
            }
            .admin-wrap{padding:28px 48px;background:var(--bg-1);font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial;min-height:100vh;color:#0f172a}
            .topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:22px;padding:20px;border-radius:14px;background:linear-gradient(90deg,rgba(255,255,255,0.85),rgba(255,255,255,0.6));box-shadow:0 6px 18px rgba(15,23,42,0.06);backdrop-filter: blur(6px)}
            .top-left{display:flex;gap:18px;align-items:center}
            .brand{display:flex;flex-direction:column}
            .brand h1{font-size:20px;margin:0}
            .brand small{font-size:12px;color:var(--muted)}

            .logout-btn{padding:10px 16px;font-size:14px;background:var(--danger);color:#fff;border:none;border-radius:10px;cursor:pointer;box-shadow:0 8px 20px rgba(220,38,38,0.18);transition:transform .15s}
            .logout-btn:hover{transform:translateY(-2px)}

            .stats-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;margin-bottom:28px}
            .stat-card{background:linear-gradient(180deg,rgba(255,255,255,0.9),var(--glass));padding:18px;border-radius:12px;box-shadow:var(--card-shadow);text-align:center;min-width:140px;transition:transform .15s, box-shadow .15s}
            .stat-card:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(2,6,23,0.12)}
            .stat-icon{font-size:26px;margin-bottom:8px}
            .stat-value{font-size:20px;font-weight:800}
            .stat-title{color:var(--muted);margin-top:6px}

            .grid{display:grid;grid-template-columns:320px 1fr 1fr;gap:28px}

            /* categories */
            .cat-col h2{margin:0 0 12px 0;padding-bottom:10px;border-bottom:2px solid rgba(31,41,55,0.04)}
            .cat-list{list-style:none;padding:10px 6px;margin:0;max-height:72vh;overflow:auto}
            .cat-item{display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;background:linear-gradient(180deg,var(--card),#fbfdff);border:1px solid rgba(14,165,233,0.06);margin-bottom:10px;transition:transform .12s}
            .cat-item:hover{transform:translateX(6px)}
            .cat-item img{width:48px;height:48px;border-radius:12px;object-fit:cover}

            /* lists shared */
            .panel{background:transparent}
            .panel h2{margin:0 0 12px 0;padding-bottom:10px;border-bottom:2px solid rgba(31,41,55,0.04)}
            .search-input{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(2,6,23,0.06);margin-bottom:14px;background:linear-gradient(180deg,#fff,#fbfdff);box-shadow:inset 0 1px 0 rgba(255,255,255,0.6)}
            .list{list-style:none;padding:6px;margin:0;max-height:72vh;overflow:auto}
            .list-item{background:linear-gradient(180deg,#ffffff,rgba(250,250,255,0.9));padding:14px;border-radius:12px;border:1px solid rgba(2,6,23,0.04);margin-bottom:12px;box-shadow:0 8px 20px rgba(2,6,23,0.04);transition:transform .12s}
            .list-item:hover{transform:translateY(-6px)}

            .user-role{font-weight:700;font-size:12px;padding:6px 10px;border-radius:999px}
            .role-admin{color:var(--danger);background:rgba(220,38,38,0.06)}
            .role-user{color:var(--accent);background:rgba(37,99,235,0.06)}

            .danger-btn{background:transparent;color:var(--danger);border:1px solid rgba(220,38,38,0.12);padding:8px 12px;border-radius:10px;font-size:13px;cursor:pointer;transition:background .12s,transform .12s}
            .danger-btn:hover{background:rgba(220,38,38,0.04);transform:translateY(-3px)}

            /* product row */
            .product-row{display:flex;align-items:center;gap:14px}
            .product-row img{width:72px;height:72px;object-fit:cover;border-radius:10px}

            /* order styles */
            .order-header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(2,6,23,0.03);padding-bottom:10px;margin-bottom:10px}
            .order-meta{font-size:13px;color:#475569;margin-bottom:12px}
            .order-items{border-top:1px solid rgba(2,6,23,0.03);padding-top:10px}
            .order-item{display:flex;align-items:center;gap:12px;margin-bottom:8px}
            .order-item img{width:48px;height:48px;border-radius:8px;object-fit:cover}
            select.status-select{padding:10px;border-radius:10px;border:1px solid rgba(2,6,23,0.06);background:#fff}

            /* small UI bits */
            .badge{display:inline-block;padding:6px 10px;border-radius:999px;background:linear-gradient(90deg,#eef2ff,#fff);font-weight:700}

            /* responsive */
            @media (max-width:1100px){.grid{grid-template-columns:1fr;}.stats-row{grid-template-columns:repeat(2,1fr);gap:12px}.admin-wrap{padding:18px}}
            @media (max-width:640px){.stats-row{grid-template-columns:1fr}.brand h1{font-size:16px}}
        `;
        const style = document.createElement('style');
        style.id = 'admin-dashboard-styles-v2';
        style.innerHTML = css;
        document.head.appendChild(style);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            try {


                const token = localStorage.getItem('token'); 

                if (!token) {
                    setError('Authentication token nathi madyo. Fari login karva vinanti.');
                    setLoading(false);
                    return; // Jo token na hoy to aagal nathi vadhvanu
                }

                // 2. Token sathe header object banavo
                const config = {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                };


                const [usersRes, productsRes, ordersRes, statsRes,categoriesRes] = await Promise.all([
                    axios.get('http://localhost:5000/admin/users', config),
                    axios.get('http://localhost:5000/admin/products', config),
                    axios.get('http://localhost:5000/admin/orders', config),
                    axios.get('http://localhost:5000/admin/stats', config),
                    axios.get('http://localhost:5000/admin/categories', config)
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
        <div className="admin-wrap">
             <div className="topbar">
                <div className="top-left">
                  <div className="brand">
                    <h1 style={{ margin: 0 }}>Welcome, {user?.name || 'Admin'}!</h1>
                    <small>Admin Dashboard</small>
                  </div>
                </div>
                <div style={{display:'flex',gap:12,alignItems:'center'}}>
                  <div className="badge">Signed in</div>
                  <button onClick={handleLogout} className="logout-btn">
                    Logout
                </button>
                </div>
            </div>
            
            <div className="stats-row">
              {stats && (
                <>
                  <StatCard title="Total Users" value={stats.totalUsers} icon="👥" />
                  <StatCard title="Total Products" value={stats.totalProducts} icon="📦" />
                  <StatCard title="Total Orders" value={stats.totalOrders} icon="🛒" />
                  <StatCard title="Total Revenue" value={`₹${stats.totalRevenue.toLocaleString()}`} icon="💰" />
                </>
              )}
            </div>

            <div className="grid">
                
                {/* CATEGORIES COLUMN (NAVO SECTION) */}
                <div className="cat-col panel">
                    <h2>Categories ({categories.length})</h2>
                    <ul className="cat-list">
                        {categories.map(category => {
                            const imagePath = category.imageUrl ? category.imageUrl.replace(/\\/g, '/') : '';
                            const fullImageUrl = imagePath ? `${backendUrl}/${imagePath}` : 'https://via.placeholder.com/150';
                            return (
                                <li key={category.id} className="cat-item">
                                    <img src={fullImageUrl} alt={category.name} />
                                    <strong style={{ fontSize: '1.05em' }}>{category.name}</strong>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* USERS COLUMN */}
                <div className="panel">
                    <h2>All Users ({filteredUsers.length})</h2>
                    <input className="search-input" type="text" placeholder="Search by name or email..." value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
                    <ul className="list">
                        {filteredUsers.map(user => (
                            <li key={user.id} className="list-item">
                                <strong>{user.name}</strong> <br />
                                <small style={{ color: '#718096' }}>{user.email}</small> <br />
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                                    <span className={`user-role ${user.role === 'ADMIN' ? 'role-admin' : 'role-user'}`}>
                                        {user.role}
                                    </span>
                                    {user.role !== 'ADMIN' && (
                                        <button onClick={() => handleDeleteUser(user.id)} className="danger-btn">
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                
                {/* PRODUCTS COLUMN */}
                <div className="panel">
                    <h2>All Products ({filteredProducts.length})</h2>
                    <input className="search-input" type="text" placeholder="Search by product or seller..." value={productSearch} onChange={(e) => setProductSearch(e.target.value)} />
                    <ul className="list">
                        {filteredProducts.map(product => {
                            const imagePath = product.imageUrl ? product.imageUrl.replace(/\\/g, '/') : '';
                            const fullImageUrl = imagePath ? `${backendUrl}/${imagePath}` : 'https://via.placeholder.com/150';
                            return (
                                <li key={product.id} className="list-item">
                                    <div className="product-row">
                                        <img src={fullImageUrl} alt={product.name} />
                                        <div style={{ flexGrow: 1 }}>
                                            <h4 style={{ margin: 0, marginBottom: '5px' }}>{product.name}</h4>
                                            <p style={{ margin: '0 0 5px 0', fontWeight: '700' }}>₹{product.price}</p>
                                            <p style={{ margin: 0, fontSize: '0.9em', color: '#4a5568' }}>
                                                <strong>Seller:</strong> {product.shop?.owner?.name || 'N/A'}
                                            </p>
                                        </div>
                                        <button onClick={() => handleDeleteProduct(product.id)} className="danger-btn" style={{alignSelf:'flex-start'}}>
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* ORDERS COLUMN */}
                <div className="panel">
                    <h2>All Orders ({filteredOrders.length})</h2>
                    <input className="search-input" type="text" placeholder="Search by ID, Buyer, or Seller..." value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} />
                    <ul className="list">
                        {filteredOrders.map(order => (
                            <li key={order.id} className="list-item">
                                {/* ... Order list item no badho code jem hato em j ... */}
                                 <div className="order-header">
                                    <div><strong style={{ fontSize: '1.05em' }}>Order #{order.id}</strong></div>
                                    <strong style={{ fontSize: '1.05em' }}>₹{order.totalAmount}</strong>
                                </div>
                                <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
                                    <label htmlFor={`status-${order.id}`} style={{ fontWeight: '700', marginRight: '10px', fontSize: '0.9em' }}>Status:</label>
                                    <select id={`status-${order.id}`} className="status-select" value={order.status} onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}>
                                        {orderStatuses.map(status => (<option key={status} value={status}>{status}</option>))}
                                    </select>
                                </div>
                                <div className="order-meta">
                                    <p style={{ margin: '4px 0' }}><strong>Buyer:</strong> {order.buyer.name} ({order.buyer.email})</p>
                                    <p style={{ margin: '4px 0' }}><strong>Seller:</strong> {order.seller.name} ({order.seller.email})</p>
                                    <p style={{ margin: '4px 0' }}><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                                </div>
                                <div className="order-items">
                                    <h5 style={{ margin: '0 0 8px 0', color: '#1a202c' }}>Items in this order:</h5>
                                    {order.items.map(item => {
                                        const imagePath = item.product.imageUrl ? item.product.imageUrl.replace(/\\/g, '/') : '';
                                        const fullImageUrl = imagePath ? `${backendUrl}/${imagePath}` : 'https://via.placeholder.com/150';
                                        return (
                                            <div key={item.id} className="order-item">
                                                <img src={fullImageUrl} alt={item.product.name} />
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
