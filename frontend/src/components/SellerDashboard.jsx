import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useAuth } from "../context/authContext";
import Navbar from './navbar';

// --- API Service Layer (CHANGED) ---
const api = {
    getSellerShop: (token) => axios.get("http://localhost:5000/seller/shop", { headers: { Authorization: `Bearer ${token}` } }),
    createShop: (shopData, token) => axios.post("http://localhost:5000/shop", shopData, { headers: { Authorization: `Bearer ${token}` } }),
    getCategories: () => axios.get("http://localhost:5000/categories"),
    getSellerProducts: (token) => axios.get("http://localhost:5000/seller/products", { headers: { Authorization: `Bearer ${token}` } }),
    addCategory: (categoryFormData, token) => axios.post("http://localhost:5000/category", categoryFormData, { headers: { Authorization: `Bearer ${token}` } }),
    addProduct: (productFormData, token) => axios.post("http://localhost:5000/product", productFormData, { headers: { Authorization: `Bearer ${token}` } }),
    updateProduct: (productId, productFormData, token) => axios.put(`http://localhost:5000/product/${productId}`, productFormData, { headers: { Authorization: `Bearer ${token}` } }),
    deleteProduct: (productId, token) => axios.delete(`http://localhost:5000/product/${productId}`, { headers: { Authorization: `Bearer ${token}` } }),
    // ADDED: API call for updating shop details
    updateShop: (shopData, token) => axios.put(`http://localhost:5000/shop`, shopData, { headers: { Authorization: `Bearer ${token}` } }),
};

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
                                    {p.imageUrl && <img src={`http://localhost:5000/${p.imageUrl.replace(/\\/g, "/")}`} alt={p.name} className="h-12 w-12 object-cover rounded" />}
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

// --- CreateShopForm (CHANGED) ---
const CreateShopForm = ({ onShopCreated, setNotification }) => {
    const { token } = useAuth();
    const [shopData, setShopData] = useState({ name: "", pincode: "", address: "", city: "", state: "" });
    const [isSubmitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setShopData({ ...shopData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await api.createShop(shopData, token);
            setNotification({ message: res.data.message, type: 'success' });
            onShopCreated(res.data.shop);
        } catch (err) {
            setNotification({ message: err.response?.data?.error || "Failed to create shop", type: 'error' });
        } finally {
            setSubmitting(false);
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
                <button type="submit" className="bg-blue-600 text-white px-4 py-3 rounded-lg w-full font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Shop'}
                </button>
            </form>
        </div>
    );
};


// --- ShopProfileModal (NEW COMPONENT) ---
const ShopProfileModal = ({ isOpen, onClose, shop, onShopUpdated, setNotification }) => {
    const { token } = useAuth();
    const [formData, setFormData] = useState({});
    const [isSubmitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (shop) {
            setFormData({
                name: shop.name || "",
                pincode: shop.pincode || "",
                address: shop.address || "",
                city: shop.city || "",
                state: shop.state || "",
            });
        }
    }, [shop]);

    if (!isOpen) return null;

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await api.updateShop(formData, token);
            setNotification({ message: "Shop details updated successfully!", type: 'success' });
            onShopUpdated(res.data.shop);
            onClose();
        } catch (err) {
            setNotification({ message: err.response?.data?.error || "Failed to update shop", type: 'error' });
        } finally {
            setSubmitting(false);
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

// --- Main SellerDashboard Component (CHANGED) ---
const SellerDashboard = () => {
    const { token } = useAuth();
    const [shop, setShop] = useState(null);
    const [shopLoading, setShopLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [notification, setNotification] = useState({ message: '', type: '' });
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    
    // ADDED: State for shop profile modal
    const [isShopModalOpen, setShopModalOpen] = useState(false);

    useEffect(() => {
        if (!token) return;
        api.getSellerShop(token).then(res => setShop(res.data)).catch(err => setShop(null)).finally(() => setShopLoading(false));
    }, [token]);
    
    const fetchCategories = useCallback(() => {
        api.getCategories().then(res => setCategories(Array.isArray(res.data) ? res.data : [])).catch(console.error);
    }, []);

    const fetchSellerProducts = useCallback(() => {
        if (!token) return;
        setProductsLoading(true);
        api.getSellerProducts(token).then(res => setProducts(res.data)).catch(console.error).finally(() => setProductsLoading(false));
    }, [token]);

    useEffect(() => {
        if (shop) {
            fetchCategories();
            fetchSellerProducts();
        }
    }, [shop, fetchCategories, fetchSellerProducts]);

    const handleDeleteProduct = async (productId) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await api.deleteProduct(productId, token);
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
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
                            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                            {/* CHANGED: Shop name is now a button */}
                            <button 
                                onClick={() => setShopModalOpen(true)}
                                className="text-lg font-semibold text-blue-600 hover:text-blue-800 bg-blue-100 px-3 py-1 rounded-md transition"
                            >
                                Shop: {shop.name}
                            </button>
                        </div>
                        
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
                
                {/* ADDED: Render the new Shop Profile Modal */}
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

// NOTE: Bija components (AddProductForm, AddCategoryForm, EditProductModal) ahi existing code pramane j raakhya chhe.
// Me fakt CreateShopForm, ShopProfileModal (navo), and SellerDashboard (main) ma j badlav karya chhe.



// No changes to AddProductForm, AddCategoryForm, CreateShopForm...
const AddProductForm = ({ categories, onProductAdded, setNotification }) => {
    const { token } = useAuth();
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
            const res = await api.addProduct(formData, token);
            setNotification({ message: res.data.message, type: 'success' });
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
    const { token } = useAuth();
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
            const res = await api.addCategory(formData, token);
            setNotification({ message: res.data.message, type: 'success' });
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
    const { token } = useAuth();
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
            await api.updateProduct(product.id, productData, token);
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


// --- Main SellerDashboard Component (CHANGED) ---

export default SellerDashboard;