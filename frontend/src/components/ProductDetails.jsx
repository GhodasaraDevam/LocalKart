import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from './navbar';
import { useAuth } from '../context/authContext';
import { buildAssetUrl } from "../components/helper";
import { useToast } from '../context/ToastContext';
import { useCart } from '../context/CartContext';
import { productService } from '../services/productService';

// --- Custom Hook ---
const useProduct = (id) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        productService.getProductById(id)
            .then((data) => setProduct(data))
            .catch(err => {
                console.error('Error fetching product:', err);
                setError(err);
            })
            .finally(() => setLoading(false));
    }, [id]);

    return { product, loading, error };
};


// --- UI Child Components ---
const PageLayout = ({ children }) => (
    <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
            {children}
        </main>
    </div>
);

const LoadingSpinner = () => <p className="text-gray-500 text-lg text-center">Loading...</p>;
const ErrorMessage = ({ message }) => <p className="text-red-500 text-lg text-center">{message}</p>;

// Hardcoded BACKEND_URL hatavi didhu

const ProductImage = ({ imageUrl, name }) => (
    <div className="aspect-square ...">
        {imageUrl ? (
            <img src={buildAssetUrl(imageUrl.replace(/\\/g, '/'))} alt={name} className="w-full h-full object-cover" />
        ) : (
            <div className="text-gray-400 text-6xl">📦</div>
        )}
    </div>
);

const QuantitySelector = ({ quantity, setQuantity }) => (
    <div className="flex items-center space-x-4 mb-6">
        <span className="text-gray-700 font-medium">Quantity:</span>
        <div className="flex items-center border rounded-lg">
            <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-100 transition duration-300">-</button>
            <span className="px-4 py-2 border-l border-r">{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)} className="px-3 py-2 hover:bg-gray-100 transition duration-300">+</button>
        </div>
    </div>
);

const ProductInfo = ({ product, quantity, setQuantity, onAddToCart, onBuyNow }) => (
    <div className="bg-white p-8 rounded-2xl shadow-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
        <p className="text-3xl font-bold text-green-600 mb-6">₹{product.price}</p>
        
        {product.description && (
            <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600">{product.description}</p>
            </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
            {product.category && <div><span className="text-sm text-gray-500">Category</span><p className="font-semibold text-gray-800">{product.category.name}</p></div>}
            <div><span className="text-sm text-gray-500">Stock</span><p className="font-semibold text-gray-800">{product.stock} available</p></div>
            {product.shop && <div className="col-span-2"><span className="text-sm text-gray-500">Sold by</span><p className="font-semibold text-gray-800">{product.shop.name}</p></div>}
        </div>
        
        <QuantitySelector quantity={quantity} setQuantity={setQuantity} />
        
        <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={onAddToCart} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-xl font-semibold transition duration-300" disabled={product.stock === 0}>
                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button onClick={onBuyNow} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold transition duration-300" disabled={product.stock === 0}>
                Buy Now
            </button>
        </div>
    </div>
);


// --- Main ProductDetails Component ---
const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const toast = useToast();
    const { addItem } = useCart();
    const { product, loading, error } = useProduct(id);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = async () => {
        if (!user) {
            navigate("/login");
            return false;
        }
        if (!product?.id) {
            toast.error('Invalid product selected');
            return false;
        }
        
        try {
            await addItem(product.id, quantity);
            toast.success('Product added to cart');
            return true; 
        } catch (err) {
            console.error("Error adding to cart:", err.response?.data || err.message);
            const msg = err.response?.data?.error || "Failed to add product to cart";
            toast.error(msg);
            return false; 
        }
    };

    const handleBuyNow = async () => {
        const success = await handleAddToCart();
        if (success && user) {
            navigate('/cart');
        }
    };
    
    const renderContent = () => {
        if (loading) return <LoadingSpinner />;
        if (error || !product) return <ErrorMessage message="Product not found" />;
        
        return (
            <>
                <button onClick={() => navigate(-1)} className="mb-6 flex items-center text-blue-600 hover:text-blue-700">
                    <span className="mr-2">←</span> Back
                </button>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <ProductImage imageUrl={product.imageUrl} name={product.name} />
                    <ProductInfo 
                        product={product} 
                        quantity={quantity} 
                        setQuantity={setQuantity}
                        onAddToCart={handleAddToCart}
                        onBuyNow={handleBuyNow}
                    />
                </div>
            </>
        );
    };

    return <PageLayout>{renderContent()}</PageLayout>;
};

export default ProductDetails;