import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from './navbar';

const API_BASE_URL = "http://localhost:5000";

const CategoryCard = ({ id, name, imageUrl, productCount }) => (
  <Link
    to={`/products/category/${id}`}
    className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center text-center group"
  >
    <div className="w-16 h-16 mb-3 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden transform group-hover:scale-110 transition-transform duration-300">
      {imageUrl ? (
        <img 
         src={`${API_BASE_URL}/${imageUrl.replace(/\\/g, "/")}`}
          alt={name}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="text-3xl">🏷️</div>
      )}
    </div>
    <h2 className="font-semibold text-gray-800 mb-1">{name}</h2>
    <p className="text-sm text-gray-500">{productCount} products</p>
  </Link>
);

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  // ADDED: Search query mate navi state
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/categories`);
        setCategories(response.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  // CHANGED: Filter logic add kari
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderContent = () => {
    if (loading) {
      return <div className="text-center py-12 text-gray-500 text-lg">Loading categories...</div>;
    }

    // CHANGED: Have filtered list par check karvanu
    if (filteredCategories.length === 0) {
      // Jo search na કારણે koi result na male to alag message batavse
      if (searchQuery) {
        return <div className="text-center py-12 text-gray-500 text-lg">No categories found for "{searchQuery}".</div>;
      }
      return <div className="text-center py-12 text-gray-500 text-lg">No categories available.</div>;
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
        {/* CHANGED: filteredCategories par map karvanu */}
        {filteredCategories.map(cat => (
          <CategoryCard 
            key={cat.id}
            id={cat.id}
            name={cat.name}
            imageUrl={cat.imageUrl}
            productCount={cat.products?.length || 0}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Shop By Category</h1>
        
        {/* ADDED: Search Input Field */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search for categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>
        
        {renderContent()}
      </div>
    </div>
  );
};

export default Categories;