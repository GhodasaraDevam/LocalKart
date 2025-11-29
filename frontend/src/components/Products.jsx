import React, { useEffect, useState, useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
import Navbar from './navbar';

export const API = import.meta.env.VITE_API_URL;
// --- API Service Layer (No changes) ---
const api = {
    fetchProducts: (categoryId) => {
        const url = categoryId
            ? `${API}/products/category/${categoryId}`
            : `${API}/products`;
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

// --- UI Child Components ---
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

const NoProductsState = ({ searchQuery, cityQuery }) => (
    <p className="text-center text-gray-500 text-lg py-12">
        {searchQuery 
            ? `No products found for "${searchQuery}"`
            : cityQuery
            ? `No products found in ${cityQuery}`
            : "No products found in this category"
        }
    </p>
);

const PageTitle = ({ categoryId, cityQuery }) => (
    <h1 className="text-3xl font-bold mb-6 text-gray-800">
        {cityQuery 
            ? `Products in ${cityQuery}` 
            : categoryId 
            ? "Products in Category" 
            : "All Products"
        }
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
            <p className="text-sm text-gray-500">{product.shop?.name || 'Local Store'}</p>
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

// --- Main Products Component ---
const Products = () => {
    const { categoryId } = useParams();
    const { products, loading, error } = useProducts(categoryId);
    const [searchQuery, setSearchQuery] = useState("");
    
    // City ne URL mathi medavva mate
    const [searchParams] = useSearchParams();
    const cityQuery = searchParams.get('city');

    // Banne filters ne combine karva mate logic
    const filteredProducts = useMemo(() => {
        let filtered = products;

        // 1. Pehla city pramane filter karo
        if (cityQuery) {
            filtered = filtered.filter(product =>
                product.shop?.city?.trim().toLowerCase().includes(cityQuery.trim().toLowerCase())
            );
        }

        // 2. Pachi search query pramane filter karo
        if (searchQuery) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        
        return filtered;
    }, [products, searchQuery, cityQuery]);

    const renderContent = () => {
        if (loading) return <LoadingState />;
        if (error) return <ErrorState />;
        if (filteredProducts.length === 0) return <NoProductsState searchQuery={searchQuery} cityQuery={cityQuery} />;
        return <ProductGrid products={filteredProducts} />;
    };

    return (
        <PageLayout>
            <PageTitle categoryId={categoryId} cityQuery={cityQuery} />
            
            <div className="mb-8">
                <input
                    type="text"
                    placeholder="Search for products by name..."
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