import React, { useEffect, useState, useCallback } from "react";
import { useAuth } from "../context/authContext";
import Navbar from './navbar';
import { buildAssetUrl } from "../components/helper";
import { sellerService } from "../services/sellerService";

// --- Child Components ---

const Notification = ({ message, type, onClose }) => {
    if (!message) return null;
    const baseStyle = "p-4 rounded-md text-white fixed bottom-5 right-5 shadow-lg z-50";
    const styles = {
        success: `${baseStyle} bg-green-500`,
        error: `${baseStyle} bg-red-500`,
    };
    useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);
    return <div className={styles[type]}>{message}</div>;
};

const ProductList = ({ products, isLoading, onEdit, onDelete }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4 text-gray-700">My Products</h3>
        {isLoading ? <p>Loading products...</p> : (
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="py-2 px-4 text-left text-gray-600">Image</th>
                            <th className="py-2 px-4 text-left text-gray-600">Name</th>
                            <th className="py-2 px-4 text-left text-gray-600">Category</th>
                            <th className="py-2 px-4 text-left text-gray-600">Price</th>
                            <th className="py-2 px-4 text-left text-gray-600">Stock</th>
                            <th className="py-2 px-4 text-left text-gray-600">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length > 0 ? products.map(p => (
                            <tr key={p.id} className="border-b hover:bg-gray-50">
                                <td className="py-2 px-4">
                                    {p.imageUrl && <img src={buildAssetUrl(p.imageUrl.replace(/\\/g, "/"))} alt={p.name} className="h-12 w-12 object-cover rounded" />}
                                </td>
                                <td className="py-2 px-4">{p.name}</td>
                                <td className="py-2 px-4">{p.category?.name || 'N/A'}</td>
                                <td className="py-2 px-4">₹{p.price}</td>
                                <td className="py-2 px-4">{p.stock}</td>
                                <td className="py-2 px-4">
                                    <button onClick={() => onEdit(p)} className="text-sm bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded-md mr-2">Edit</button>
                                    <button onClick={() => onDelete(p.id)} className="text-sm bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded-md">Delete</button>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan="6" className="py-4 text-center text-gray-500">No products found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        )}
    </div>
);

const SellerPresentationBanner = ({ shopName }) => (
    <div className="mb-6 rounded-2xl border border-[#dbe4ff] bg-gradient-to-r from-[#eef2ff] via-[#f5f3ff] to-[#fff1e8] p-5 md:p-6 card-shimmer">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#5f49f3]">SIH PRESENTATION MODE</p>
                <h2 className="mt-1 text-2xl md:text-3xl font-black text-[#111827]">{shopName || 'Your Shop'} Performance Hub</h2>
                <p className="mt-2 text-sm text-[#475569]">Live operational snapshot, order throughput, and inventory health in one view.</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#334155]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Real-time data view
            </div>
        </div>
    </div>
);

const SellerStatCards = ({ products = [], activeOrders = [], historyOrders = [] }) => {
    const totalProducts = products.length;
    const lowStock = products.filter((item) => Number(item.stock || 0) < 10).length;
    const activeCount = activeOrders.length;
    const completedCount = historyOrders.filter((order) => String(order.status).toUpperCase() === 'DELIVERED').length;
    const totalRevenue = historyOrders
        .filter((order) => String(order.status).toUpperCase() === 'DELIVERED')
        .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

    const cards = [
        { title: 'Products Live', value: totalProducts, icon: 'inventory_2' },
        { title: 'Active Orders', value: activeCount, icon: 'local_shipping' },
        { title: 'Delivered Orders', value: completedCount, icon: 'task_alt' },
        { title: 'Revenue (Delivered)', value: `₹${totalRevenue.toFixed(0)}`, icon: 'payments' },
        { title: 'Low Stock Alerts', value: lowStock, icon: 'warning' },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-8">
            {cards.map((card) => (
                <div key={card.title} className="rounded-xl border border-[#e5e7eb] bg-white p-4 shadow-sm hover-lift card-shimmer">
                    <div className="w-10 h-10 rounded-lg bg-[#ede9fe] text-[#5f49f3] grid place-items-center mb-3">
                        <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{card.icon}</span>
                    </div>
                    <p className="text-sm text-[#64748b]">{card.title}</p>
                    <p className="text-2xl font-bold text-[#111827] mt-1">{card.value}</p>
                </div>
            ))}
        </div>
    );
};

// --- CreateShopForm ---
const CreateShopForm = ({ onShopCreated, setNotification }) => {
    const [shopData, setShopData] = useState({ name: "", pincode: "", address: "", city: "", state: "", latitude: "", longitude: "" });
    const [isSubmitting, setSubmitting] = useState(false);
    const [isLocating, setLocating] = useState(false);

    const handleChange = (e) => {
        setShopData({ ...shopData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const data = await sellerService.createShop(shopData);
            setNotification({ message: data.message || 'Shop created successfully!', type: 'success' });
            onShopCreated(data.shop);
        } catch (err) {
            setNotification({ message: err.response?.data?.error || "Failed to create shop", type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    const handleUseCurrentLocation = async () => {
        if (!navigator.geolocation) {
            setNotification({ message: 'Geolocation is not supported by this browser.', type: 'error' });
            return;
        }

        try {
            setLocating(true);
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0,
                });
            });

            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            setShopData((prev) => ({ ...prev, latitude: String(lat), longitude: String(lng) }));
            setNotification({ message: 'Shop coordinates detected successfully.', type: 'success' });
        } catch {
            setNotification({ message: 'Unable to detect location. You can enter coordinates manually.', type: 'error' });
        } finally {
            setLocating(false);
        }
    };
    
    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Welcome, Seller!</h2>
            <p className="text-center text-gray-500 mb-6">Let's start by creating your shop.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="name" value={shopData.name} onChange={handleChange} placeholder="Shop Name (e.g., Maro's Fresh Mart)" className="w-full p-3 border rounded-lg" required />
                <input name="address" value={shopData.address} onChange={handleChange} placeholder="Full Address" className="w-full p-3 border rounded-lg" required />
                <div className="grid grid-cols-2 gap-4">
                    <input name="pincode" value={shopData.pincode} onChange={handleChange} placeholder="Pincode" className="w-full p-3 border rounded-lg" required />
                    <input name="city" value={shopData.city} onChange={handleChange} placeholder="City" className="w-full p-3 border rounded-lg" required />
                </div>
                <input name="state" value={shopData.state} onChange={handleChange} placeholder="State" className="w-full p-3 border rounded-lg" required />
                <div className="grid grid-cols-2 gap-4">
                    <input name="latitude" type="number" step="any" value={shopData.latitude} onChange={handleChange} placeholder="Latitude" className="w-full p-3 border rounded-lg" />
                    <input name="longitude" type="number" step="any" value={shopData.longitude} onChange={handleChange} placeholder="Longitude" className="w-full p-3 border rounded-lg" />
                </div>
                <button type="button" onClick={handleUseCurrentLocation} className="w-full p-3 border rounded-lg text-gray-700 font-medium" disabled={isLocating || isSubmitting}>
                    {isLocating ? 'Detecting location...' : 'Use My Current Location'}
                </button>
                <button type="submit" className="bg-blue-600 text-white px-4 py-3 rounded-lg w-full font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Shop'}
                </button>
            </form>
        </div>
    );
};


// --- ShopProfileModal ---
const ShopProfileModal = ({ isOpen, onClose, shop, onShopUpdated, setNotification }) => {
    const [formData, setFormData] = useState({});
    const [isSubmitting, setSubmitting] = useState(false);
    const [isLocating, setLocating] = useState(false);

    useEffect(() => {
        if (shop) {
            setFormData({
                name: shop.name || "",
                pincode: shop.pincode || "",
                address: shop.address || "",
                city: shop.city || "",
                state: shop.state || "",
                latitude: shop.latitude ?? "",
                longitude: shop.longitude ?? "",
            });
        }
    }, [shop]);

    if (!isOpen) return null;

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const data = await sellerService.updateShop(formData);
            setNotification({ message: "Shop details updated successfully!", type: 'success' });
            onShopUpdated(data.shop);
            onClose();
        } catch (err) {
            setNotification({ message: err.response?.data?.error || "Failed to update shop", type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    const handleUseCurrentLocation = async () => {
        if (!navigator.geolocation) {
            setNotification({ message: 'Geolocation is not supported by this browser.', type: 'error' });
            return;
        }

        try {
            setLocating(true);
            const position = await new Promise((resolve, reject) => {
                navigator.geolocation.getCurrentPosition(resolve, reject, {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0,
                });
            });

            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            setFormData((prev) => ({ ...prev, latitude: String(lat), longitude: String(lng) }));
            setNotification({ message: 'Shop coordinates updated from your location.', type: 'success' });
        } catch {
            setNotification({ message: 'Unable to detect location. Enter coordinates manually.', type: 'error' });
        } finally {
            setLocating(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6">Shop Profile</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Shop Name" className="w-full p-2 border rounded" required />
                    <input name="address" value={formData.address} onChange={handleChange} placeholder="Full Address" className="w-full p-2 border rounded" required />
                    <div className="grid grid-cols-2 gap-4">
                        <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" className="w-full p-2 border rounded" required />
                        <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className="w-full p-2 border rounded" required />
                    </div>
                    <input name="state" value={formData.state} onChange={handleChange} placeholder="State" className="w-full p-2 border rounded" required />
                    <div className="grid grid-cols-2 gap-4">
                        <input name="latitude" type="number" step="any" value={formData.latitude} onChange={handleChange} placeholder="Latitude" className="w-full p-2 border rounded" />
                        <input name="longitude" type="number" step="any" value={formData.longitude} onChange={handleChange} placeholder="Longitude" className="w-full p-2 border rounded" />
                    </div>
                    <button type="button" onClick={handleUseCurrentLocation} className="w-full p-2 border rounded text-gray-700" disabled={isLocating || isSubmitting}>
                        {isLocating ? 'Detecting location...' : 'Use My Current Location'}
                    </button>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-300 text-gray-800 px-4 py-2 rounded">Cancel</button>
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Main SellerDashboard Component ---
const SellerDashboard = () => {
    const { token } = useAuth();
    const [shop, setShop] = useState(null);
    const [shopLoading, setShopLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [activeOrders, setActiveOrders] = useState([]);
    const [historyOrders, setHistoryOrders] = useState([]);
    const [notification, setNotification] = useState({ message: '', type: '' });
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    
    // ADDED: State for shop profile modal
    const [isShopModalOpen, setShopModalOpen] = useState(false);

    useEffect(() => {
        if (!token) return;
        sellerService.getSellerShop().then((data) => setShop(data)).catch(() => setShop(null)).finally(() => setShopLoading(false));
    }, [token]);
    
    const fetchCategories = useCallback(() => {
        sellerService.getCategories().then((data) => setCategories(Array.isArray(data) ? data : [])).catch(console.error);
    }, []);

    const fetchSellerProducts = useCallback(() => {
        if (!token) return;
        setProductsLoading(true);
        sellerService.getSellerProducts().then((data) => setProducts(Array.isArray(data) ? data : [])).catch(console.error).finally(() => setProductsLoading(false));
    }, [token]);

    useEffect(() => {
        if (shop) {
            fetchCategories();
            fetchSellerProducts();
        }
    }, [shop, fetchCategories, fetchSellerProducts]);

    const fetchSellerOrderStats = useCallback(async () => {
        if (!token) return;
        try {
            setOrdersLoading(true);
            const [activeData, historyData] = await Promise.all([
                sellerService.getSellerOrders(),
                sellerService.getSellerOrderHistory(),
            ]);
            setActiveOrders(Array.isArray(activeData) ? activeData : []);
            setHistoryOrders(Array.isArray(historyData) ? historyData : []);
        } catch {
            setActiveOrders([]);
            setHistoryOrders([]);
        } finally {
            setOrdersLoading(false);
        }
    }, [token]);

    useEffect(() => {
        if (shop) {
            fetchSellerOrderStats();
        }
    }, [shop, fetchSellerOrderStats]);

    const handleDeleteProduct = async (productId) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await sellerService.deleteProduct(productId);
                setNotification({ message: "Product deleted successfully!", type: 'success' });
                setProducts(prevProducts => prevProducts.filter(p => p.id !== productId));
            } catch (err) {
                setNotification({ message: err.response?.data?.error || "Failed to delete product", type: 'error' });
            }
        }
    };

    const handleOpenEditModal = (product) => {
        setEditingProduct(product);
        setEditModalOpen(true);
    };

    const handleCloseEditModal = () => {
        setEditingProduct(null);
        setEditModalOpen(false);
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />
            <div className="container mx-auto p-4 sm:p-6">
                {shopLoading ? (
                    <p className="text-center text-gray-500 mt-10">Loading Dashboard...</p>
                ) : !shop ? (
                    <CreateShopForm 
                        onShopCreated={(newShop) => setShop(newShop)} 
                        setNotification={setNotification} 
                    />
                ) : (
                    <>
                        <SellerPresentationBanner shopName={shop?.name} />

                        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
                            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                            <button 
                                onClick={() => setShopModalOpen(true)}
                                className="text-lg font-semibold text-blue-600 hover:text-blue-800 bg-blue-100 px-3 py-1 rounded-md transition"
                            >
                                Shop: {shop.name}
                            </button>
                        </div>

                        {ordersLoading || productsLoading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-8">
                                {Array.from({ length: 5 }).map((_, idx) => (
                                    <div key={idx} className="h-[116px] rounded-xl bg-slate-100 animate-pulse border border-slate-200" />
                                ))}
                            </div>
                        ) : (
                            <SellerStatCards products={products} activeOrders={activeOrders} historyOrders={historyOrders} />
                        )}
                        
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
                            <div className="lg:col-span-3"><AddProductForm categories={categories} onProductAdded={fetchSellerProducts} setNotification={setNotification} /></div>
                            <div className="lg:col-span-2"><AddCategoryForm onCategoryAdded={fetchCategories} setNotification={setNotification} /></div>
                        </div>

                        <div>
                            <ProductList products={products} isLoading={productsLoading} onEdit={handleOpenEditModal} onDelete={handleDeleteProduct} />
                        </div>
                    </>
                )}
                <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: '', type: '' })} />
                
                <EditProductModal isOpen={isEditModalOpen} onClose={handleCloseEditModal} product={editingProduct} categories={categories} onProductUpdated={fetchSellerProducts} setNotification={setNotification} />
                
                {shop && <ShopProfileModal 
                    isOpen={isShopModalOpen}
                    onClose={() => setShopModalOpen(false)}
                    shop={shop}
                    onShopUpdated={(updatedShop) => setShop(updatedShop)}
                    setNotification={setNotification}
                />}
            </div>
        </div>
    );
};

const AddProductForm = ({ categories, onProductAdded, setNotification }) => {
    const [product, setProduct] = useState({ name: "", price: "", description: "", categoryId: "", stock: "" });
    const [image, setImage] = useState(null);
    const [isSubmitting, setSubmitting] = useState(false);
    const handleChange = (e) => setProduct({ ...product, [e.target.name]: e.target.value });
    const handleImageChange = (e) => setImage(e.target.files[0]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!image) {
            setNotification({ message: "Please select an image for the product.", type: 'error' });
            return;
        }
        setSubmitting(true);
        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('price', product.price);
        formData.append('description', product.description);
        formData.append('categoryId', product.categoryId);
        formData.append('stock', product.stock || 100);
        formData.append('image', image);
        try {
            const data = await sellerService.addProduct(formData);
            setNotification({ message: data.message || 'Product added successfully', type: 'success' });
            setProduct({ name: "", price: "", description: "", categoryId: "", stock: "" });
            setImage(null);
            e.target.reset();
            onProductAdded();
        } catch (err) {
            setNotification({ message: err.response?.data?.error || "Failed to add product", type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };
    return (
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
            <h3 className="text-2xl font-semibold mb-4 text-gray-700">Add a New Product</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="name" value={product.name} onChange={handleChange} placeholder="Product Name" className="w-full p-2 border rounded" required />
                <input name="price" type="number" value={product.price} onChange={handleChange} placeholder="Price" className="w-full p-2 border rounded" required />
                <input name="stock" type="number" value={product.stock} onChange={handleChange} placeholder="Stock Quantity (Default: 100)" className="w-full p-2 border rounded" />
                <textarea name="description" value={product.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border rounded"></textarea>
                <select name="categoryId" value={product.categoryId} onChange={handleChange} className="w-full p-2 border rounded" required>
                    <option value="">Select Category</option>
                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>
                <div>
                    <label htmlFor="productImage" className="block text-sm font-medium text-gray-600 mb-1">Product Image</label>
                    <input id="productImage" name="image" type="file" onChange={handleImageChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" required />
                </div>
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Adding...' : 'Add Product'}
                </button>
            </form>
        </div>
    );
};
const AddCategoryForm = ({ onCategoryAdded, setNotification }) => {
    const [categoryName, setCategoryName] = useState("");
    const [image, setImage] = useState(null);
    const [isSubmitting, setSubmitting] = useState(false);
    const handleImageChange = (e) => setImage(e.target.files[0]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!categoryName.trim() || !image) {
            setNotification({ message: "Category name and image are required.", type: 'error' });
            return;
        }
        setSubmitting(true);
        const formData = new FormData();
        formData.append('name', categoryName);
        formData.append('image', image);
        try {
            const data = await sellerService.addCategory(formData);
            setNotification({ message: data.message || 'Category added successfully', type: 'success' });
            setCategoryName("");
            setImage(null);
            e.target.reset();
            onCategoryAdded();
        } catch (err) {
            setNotification({ message: err.response?.data?.error || "Failed to add category", type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };
    return (
        <div className="bg-white p-6 rounded-lg shadow-md h-full">
            <h3 className="text-2xl font-semibold mb-4 text-gray-700">Add a New Category</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="categoryName" className="block text-sm font-medium text-gray-600 mb-1">Category Name</label>
                    <input id="categoryName" name="categoryName" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} placeholder="e.g., Fresh Vegetables" className="w-full p-2 border rounded" required />
                </div>
                <div>
                    <label htmlFor="categoryImage" className="block text-sm font-medium text-gray-600 mb-1">Category Image</label>
                    <input id="categoryImage" name="image" type="file" onChange={handleImageChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100" required />
                </div>
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Adding...' : 'Add Category'}
                </button>
            </form>
        </div>
    );
};


// --- ADDED: New Component for Editing Product ---
const EditProductModal = ({ isOpen, onClose, product, categories, onProductUpdated, setNotification }) => {
    const [formData, setFormData] = useState({});
    const [image, setImage] = useState(null);
    const [isSubmitting, setSubmitting] = useState(false);

    useEffect(() => {
        // When the product prop is available, populate the form data
        if (product) {
            setFormData({
                name: product.name || "",
                price: product.price || "",
                description: product.description || "",
                categoryId: product.categoryId || "",
                stock: product.stock || "",
            });
        }
    }, [product]);

    if (!isOpen || !product) return null;

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleImageChange = (e) => setImage(e.target.files[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const productData = new FormData();
        Object.keys(formData).forEach(key => productData.append(key, formData[key]));
        if (image) {
            productData.append('image', image); // Append new image if selected
        }

        try {
            await sellerService.updateProduct(product.id, productData);
            setNotification({ message: "Product updated successfully!", type: 'success' });
            onProductUpdated(); // Refresh the product list
            onClose(); // Close the modal
        } catch (err) {
            setNotification({ message: err.response?.data?.error || "Failed to update product", type: 'error' });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6">Edit Product</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Product Name" className="w-full p-2 border rounded" required />
                    <input name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Price" className="w-full p-2 border rounded" required />
                    <input name="stock" type="number" value={formData.stock} onChange={handleChange} placeholder="Stock" className="w-full p-2 border rounded" />
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className="w-full p-2 border rounded"></textarea>
                    <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="w-full p-2 border rounded" required>
                        <option value="">Select Category</option>
                        {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Change Image (Optional)</label>
                        <input name="image" type="file" onChange={handleImageChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-300 text-gray-800 px-4 py-2 rounded">Cancel</button>
                        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded" disabled={isSubmitting}>
                            {isSubmitting ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SellerDashboard;