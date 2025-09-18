import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { useAuth } from "../context/authContext";
import Navbar from './navbar';

// --- API Service Layer (No changes needed here) ---
const api = {
    getSellerShop: (token) => axios.get("http://localhost:5000/seller/shop", { headers: { Authorization: `Bearer ${token}` } }),
    createShop: (shopData, token) => axios.post("http://localhost:5000/shop", shopData, { headers: { Authorization: `Bearer ${token}` } }),
    getCategories: () => axios.get("http://localhost:5000/categories"),
    getSellerProducts: (token) => axios.get("http://localhost:5000/seller/products", { headers: { Authorization: `Bearer ${token}` } }),
    // Note: The function signature remains the same, but it will now receive FormData.
    addCategory: (categoryFormData, token) => axios.post("http://localhost:5000/category", categoryFormData, { headers: { Authorization: `Bearer ${token}` } }),
    addProduct: (productFormData, token) => axios.post("http://localhost:5000/product", productFormData, { headers: { Authorization: `Bearer ${token}` } }),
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

// MODIFIED: ProductList to show image
const ProductList = ({ products, isLoading }) => (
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
                        </tr>
                    </thead>
                    <tbody>
                        {products.length > 0 ? products.map(p => (
                            <tr key={p.id} className="border-b hover:bg-gray-50">
                                <td className="py-2 px-4">
                                    {/* Assuming backend returns an 'imageUrl' property */}
                                    {p.imageUrl && <img src={`http://localhost:5000/${p.imageUrl}`} alt={p.name} className="h-12 w-12 object-cover rounded" />}
                                </td>
                                <td className="py-2 px-4">{p.name}</td>
                                <td className="py-2 px-4">{p.category?.name || 'N/A'}</td>
                                <td className="py-2 px-4">₹{p.price}</td>
                                <td className="py-2 px-4">{p.stock}</td>
                            </tr>
                        )) : (
                            <tr><td colSpan="5" className="py-4 text-center text-gray-500">No products found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        )}
    </div>
);

// MODIFIED: AddProductForm to include image upload
const AddProductForm = ({ categories, onProductAdded, setNotification }) => {
    const { token } = useAuth();
    const [product, setProduct] = useState({ name: "", price: "", description: "", categoryId: "", stock: "" });
    const [image, setImage] = useState(null); // State for the image file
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

        // Use FormData to send file and text data together
        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('price', product.price);
        formData.append('description', product.description);
        formData.append('categoryId', product.categoryId);
        formData.append('stock', product.stock || 100);
        formData.append('image', image); // Append the image file

        try {
            const res = await api.addProduct(formData, token);
            setNotification({ message: res.data.message, type: 'success' });
            setProduct({ name: "", price: "", description: "", categoryId: "", stock: "" });
            setImage(null);
            e.target.reset(); // Reset the form fields including the file input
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

// MODIFIED: AddCategoryForm to include image upload
const AddCategoryForm = ({ onCategoryAdded, setNotification }) => {
    const { token } = useAuth();
    const [categoryName, setCategoryName] = useState("");
    const [image, setImage] = useState(null); // State for the category image
    const [isSubmitting, setSubmitting] = useState(false);

    const handleImageChange = (e) => setImage(e.target.files[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!categoryName.trim()) {
            setNotification({ message: "Category name cannot be empty", type: 'error' });
            return;
        }
        if (!image) {
            setNotification({ message: "Please select an image for the category.", type: 'error' });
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
            e.target.reset(); // Reset form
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
                    <input
                        id="categoryName"
                        name="categoryName"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        placeholder="e.g., Fresh Vegetables"
                        className="w-full p-2 border rounded"
                        required
                    />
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

const CreateShopForm = ({ onShopCreated, setNotification }) => {
    const { token } = useAuth();
    const [shopName, setShopName] = useState("");
    const [isSubmitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await api.createShop({ name: shopName, pincode: "000000" }, token);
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
                <div>
                    <label htmlFor="shopName" className="block text-sm font-medium text-gray-700 mb-1">Shop Name</label>
                    <input
                        id="shopName"
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        placeholder="e.g., Maro's Fresh Mart"
                        className="w-full p-3 border rounded-lg"
                        required
                    />
                </div>
                <button type="submit" className="bg-blue-600 text-white px-4 py-3 rounded-lg w-full font-semibold" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Shop'}
                </button>
            </form>
        </div>
    );
};

// --- Main SellerDashboard Component (No changes needed here) ---
const SellerDashboard = () => {
    const { token } = useAuth();
    const [shop, setShop] = useState(null);
    const [shopLoading, setShopLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [notification, setNotification] = useState({ message: '', type: '' });

    useEffect(() => {
        if (!token) return;
        api.getSellerShop(token)
            .then(res => setShop(res.data))
            .catch(err => {
                console.log("No shop found for seller, showing create form.");
                setShop(null);
            })
            .finally(() => setShopLoading(false));
    }, [token]);

    const fetchCategories = useCallback(() => {
        api.getCategories().then(res => {
            if (res.data.success) setCategories(res.data.categories);
            else if (Array.isArray(res.data)) setCategories(res.data);
        }).catch(err => console.error(err));
    }, []);

    const fetchSellerProducts = useCallback(() => {
        if (!token) return;
        setProductsLoading(true);
        api.getSellerProducts(token)
            .then(res => setProducts(res.data))
            .catch(err => console.error(err))
            .finally(() => setProductsLoading(false));
    }, [token]);

    useEffect(() => {
        if (shop) {
            fetchCategories();
            fetchSellerProducts();
        }
    }, [shop, fetchCategories, fetchSellerProducts]);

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
                            <span className="text-lg font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-md">Shop: {shop.name}</span>
                        </div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
                            <div className="lg:col-span-3">
                                <AddProductForm 
                                    categories={categories} 
                                    onProductAdded={fetchSellerProducts} 
                                    setNotification={setNotification} 
                                />
                            </div>
                            <div className="lg:col-span-2">
                                <AddCategoryForm 
                                    onCategoryAdded={fetchCategories} 
                                    setNotification={setNotification} 
                                />
                            </div>
                        </div>

                        <div>
                            <ProductList products={products} isLoading={productsLoading} />
                        </div>
                    </>
                )}
                <Notification message={notification.message} type={notification.type} onClose={() => setNotification({ message: '', type: '' })} />
            </div>
        </div>
    );
};

export default SellerDashboard;