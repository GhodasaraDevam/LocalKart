import React, { useEffect, useState, useMemo } from "react"; // useMemo import karyo
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Navbar from './navbar';

// --- API Service Layer (No changes) ---
const api = {
    fetchProducts: (categoryId) => {
        const url = categoryId
            ? `http://localhost:5000/products/category/${categoryId}`
            : `http://localhost:5000/products`;
        return axios.get(url);
    }
};

// --- Custom Hook (No changes) ---
const useProducts = (categoryId) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        api.fetchProducts(categoryId)
            .then(res => setProducts(res.data))
            .catch(err => {
                console.error('Error fetching products:', err);
                setError(err);
                setProducts([]);
            })
            .finally(() => setLoading(false));
    }, [categoryId]);

    return { products, loading, error };
};

// --- UI Child Components (No changes) ---
const PageLayout = ({ children }) => (
    <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
            {children}
        </main>
    </div>
);
const LoadingState = () => <p className="text-center text-gray-500 text-lg py-12">Loading products...</p>;
const ErrorState = () => <p className="text-center text-red-500 text-lg py-12">Failed to load products. Please try again.</p>;
const NoProductsState = ({ searchQuery }) => (
    <p className="text-center text-gray-500 text-lg py-12">
        {searchQuery 
            ? `No products found for "${searchQuery}"`
            : "No products found in this category"
        }
    </p>
);
const PageTitle = ({ categoryId }) => (
    <h1 className="text-3xl font-bold mb-6 text-gray-800">
        {categoryId ? "Products in Category" : "All Products"}
    </h1>
);
const BACKEND_URL = "http://localhost:5000";
const ProductCard = ({ product }) => (
    <Link
        to={`/product/${product.id}`}
        className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden flex flex-col"
    >
        <div className="aspect-square bg-gray-100 flex items-center justify-center">
            {product.imageUrl ? (
                <img src={`${BACKEND_URL}/${product.imageUrl.replace(/\\/g, "/")}`} alt={product.name} className="w-full h-full object-cover" />
            ) : (
                <div className="text-gray-400 text-4xl">📦</div>
            )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
            <h2 className="font-semibold text-gray-800 mb-2 line-clamp-2 flex-grow">{product.name}</h2>
            <div className="mt-auto">
                <p className="text-green-600 font-bold text-lg">₹{product.price}</p>
                {product.category && <p className="text-sm text-gray-500 mt-1">{product.category.name}</p>}
                <p className="text-sm text-gray-500 mt-1">Stock: {product.stock}</p>
            </div>
        </div>
    </Link>
);
const ProductGrid = ({ products }) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
);

// --- Main Products Component (CHANGED) ---
// Have aa component search state ane filtering logic handle kare chhe.
const Products = () => {
    const { categoryId } = useParams();
    const { products, loading, error } = useProducts(categoryId);
    
    // ADDED: Search query mate navi state
    const [searchQuery, setSearchQuery] = useState("");

    // ADDED: Search logic. 'useMemo' vaprāyu jethi performance sārī rahe.
    // Aa function khāli 'products' ke 'searchQuery' badlāy tyārej farīthī chālshe.
    const filteredProducts = useMemo(() => {
        if (!searchQuery) {
            return products; // Jo search khali hoy to badhi products batavo
        }
        return products.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [products, searchQuery]);

    const renderContent = () => {
        if (loading) return <LoadingState />;
        if (error) return <ErrorState />;
        // CHANGED: Have filtered list par check karvanu
        if (filteredProducts.length === 0) return <NoProductsState searchQuery={searchQuery} />;
        return <ProductGrid products={filteredProducts} />;
    };

    return (
        <PageLayout>
            <PageTitle categoryId={categoryId} />
            
            {/* ADDED: Search input field */}
            <div className="mb-8">
                <input
                    type="text"
                    placeholder="Search for products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
            </div>

            {renderContent()}
        </PageLayout>
    );
};

export default Products;