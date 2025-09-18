import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import Navbar from './navbar';

// --- API Service Layer ---
// API calls ne component thi alag, potana functions ma muki didha.
const api = {
    fetchProducts: (categoryId) => {
        const url = categoryId
            ? `http://localhost:5000/products/category/${categoryId}`
            : `http://localhost:5000/products`;
        return axios.get(url);
    }
};

// --- Custom Hook ---
// Aa hook products data fetch karvani, loading and error state manage karvani badhi logic sambhalshe.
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
// Page na alag-alag UI sections ne potana components ma todi didha.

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
const NoProductsState = () => <p className="text-center text-gray-500 text-lg py-12">No products found</p>;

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
                <img src={`${BACKEND_URL}/${product.imageUrl}`} alt={product.name} className="w-full h-full object-cover" />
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


// --- Main Products Component ---
// Have aa component ekdam clean chhe ane alag alag states handle kare chhe.
const Products = () => {
    const { categoryId } = useParams();
    const { products, loading, error } = useProducts(categoryId);

    const renderContent = () => {
        if (loading) return <LoadingState />;
        if (error) return <ErrorState />;
        if (products.length === 0) return <NoProductsState />;
        return <ProductGrid products={products} />;
    };

    return (
        <PageLayout>
            <PageTitle categoryId={categoryId} />
            {renderContent()}
        </PageLayout>
    );
};

export default Products;