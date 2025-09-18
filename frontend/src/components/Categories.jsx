import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from './navbar';

// 1. API URL ne ek common jagya par muki didho.
const API_BASE_URL = "http://localhost:5000";

// 2. Category card mate ek alag component banavyo.
// Aana thi main component clean rahe chhe and aa card bija koi page par pan use thai shake.
const CategoryCard = ({ id, name, imageUrl, productCount }) => (
  <Link
    to={`/products/category/${id}`}
    className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 flex flex-col items-center text-center group"
  >
    <div className="w-16 h-16 mb-3 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden transform group-hover:scale-110 transition-transform duration-300">
      {imageUrl ? (
        <img 
         src={`${API_BASE_URL}/${imageUrl}`}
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
  // 3. Loading state add kari jethi user ne ખબર pade ke data aavi rahyo chhe.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/categories`);
        setCategories(response.data);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setCategories([]); // Error aave to empty kari do.
      } finally {
        // 4. Data aavi jay ke error aave, loading state 'false' thai javi joiye.
        setLoading(false);
      }
    };

    fetchCategories();
  }, []); // Empty array matlab ke aa effect component mount thay tyare ekaj var chalshe.

  // 5. Conditional rendering mate ek function banavyo jethi return part clean rahe.
  const renderContent = () => {
    if (loading) {
      return <div className="text-center py-12 text-gray-500 text-lg">Loading categories...</div>;
    }

    if (categories.length === 0) {
      return <div className="text-center py-12 text-gray-500 text-lg">No categories found.</div>;
    }

    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
        {categories.map(cat => (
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
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Shop By Category</h1>
        {renderContent()}
      </div>
    </div>
  );
};

export default Categories;