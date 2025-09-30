// File: src/pages/Home.jsx (FINAL AAKHO CODE)
import React, { useState, useEffect } from 'react';
import { useNavigate ,Link} from 'react-router-dom';
import Navbar from '../components/navbar';
import main from '../assets/main.png';
import fruit from '../assets/strawberry.png';

// --- Original Data (Tamaro Juno Data) ---
const categoriesData = [
  { id: 1, name: 'Strawberries', imageUrl: fruit },
  { id: 2, name: 'Raspberries', imageUrl: fruit },
  { id: 3, name: 'Oranges', imageUrl: fruit },
  { id: 4, name: 'Limes', imageUrl: fruit },
  { id: 5, name: 'Grapefruits', imageUrl: fruit },
  { id: 6, name: 'Apples', imageUrl: fruit },
];

const productsData = [
  { id: 1, name: 'Fresh Orange', weight: '1 Kg', price: '₹120', imageUrl: 'https://placehold.co/150x150/ffe4e6/be123c?text=Orange' },
  { id: 2, name: 'Sweet Orange', weight: '1 Kg', price: '₹140', imageUrl: 'https://placehold.co/150x150/ffe4e6/be123c?text=Orange' },
  { id: 3, name: 'Organic Orange', weight: '1 Kg', price: '₹180', imageUrl: 'https://placehold.co/150x150/ffe4e6/be123c?text=Orange' },
  { id: 4, name: 'Navel Orange', weight: '1 Kg', price: '₹110', imageUrl: 'https://placehold.co/150x150/ffe4e6/be123c?text=Orange' },
  { id: 5, name: 'Valencia Orange', weight: '1 Kg', price: '₹130', imageUrl: 'https://placehold.co/150x150/ffe4e6/be123c?text=Orange' },
  { id: 6, name: 'Green Apple', weight: '1 Kg', price: '₹150', imageUrl: 'https://placehold.co/150x150/d1fae5/065f46?text=Apple' },
  { id: 7, name: 'Red Grapes', weight: '500g', price: '₹80', imageUrl: 'https://placehold.co/150x150/fbcfe8/db2777?text=Grapes' },
  { id: 8, name: 'Bananas', weight: '1 Dozen', price: '₹50', imageUrl: 'https://placehold.co/150x150/fffacd/eab308?text=Banana' },
];


// --- Child Components ---

const HeroSection = ({ onSearch }) => {
    const [city, setCity] = useState('');

    const handleSearchClick = () => {
        if (!city.trim()) {
            alert("Please enter a city name.");
            return;
        }
        onSearch(city);
    };

    return (
        <section className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl p-6 md:p-10 lg:p-16 flex flex-col lg:flex-row items-center justify-between mb-12 shadow-lg">
            <div className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-800 leading-tight mb-4">
                    Shop from <span className="text-blue-600">Stores near you</span>
                </h1>
                <p className="text-gray-600 text-base md:text-lg mb-6">
                    Discover products from your local stores, delivered right to your doorstep. Enter your city to explore.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                    <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Enter Your City" className="flex-grow p-3 border bg-white border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm w-full sm:max-w-xs" />
                    <button onClick={handleSearchClick} className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition duration-300 shadow-md w-full sm:w-auto">
                        Find Products
                    </button>
                </div>
            </div>
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
                <img src={main} alt="Delivery Illustration" className="w-auto h-auto max-h-[50vh] max-w-full rounded-xl" />
            </div>
        </section>
    );
};

const CategoryCard = ({ category, onClick }) => (
    <div onClick={onClick} className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center text-center hover:shadow-lg transition duration-300 cursor-pointer">
        <img src={category.imageUrl} alt={category.name} className="w-24 h-24 mb-3 rounded-lg" />
        <span className="text-gray-700 font-medium">{category.name}</span>
    </div>
);

const ProductCard = ({ product, onClick }) => (
    <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition duration-300">
        <img src={product.imageUrl} alt={product.name} className="w-full h-32 object-contain mb-3 rounded-lg" />
        <h3 className="font-semibold text-gray-800">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{product.weight}</p>
        <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-green-600">{product.price}</span>
            <button onClick={onClick} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm hover:bg-green-200 transition duration-300">
                View
            </button>
        </div>
    </div>
);

const Section = ({ title, children, onViewAllClick }) => (
    <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{title}</h2>
            {onViewAllClick && (
                <button onClick={onViewAllClick} className="text-blue-600 hover:text-blue-700 font-medium">View All</button>
            )}
        </div>
        {children}
    </section>
);

const CallToAction = ({ onNavigate }) => (
    <section className="bg-white rounded-2xl p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between mb-12 shadow-lg">
        <div className="md:w-2/3 text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Order Now Your Grocery!</h2>
            <p className="text-gray-600 text-base md:text-lg">Fresh groceries delivered to your doorstep.</p>
        </div>
        <div className="md:w-1/3 flex justify-center md:justify-end">
            <button onClick={() => onNavigate('/products')} className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition duration-300 shadow-md">
                Order Now
            </button>
        </div>
    </section>
);

const AppFooter = () => (
    <footer className="bg-gray-800 text-white py-12 px-6 md:px-12 lg:px-24">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
                <h3 className="text-xl font-bold mb-4">LocalKart</h3>
                <p className="text-gray-400">Your local grocery delivery service.</p>
            </div>
            <div>
                <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2">
                    <li><Link to="/" className="text-gray-400 hover:text-white">Home</Link></li>
                    <li><Link to="/categories" className="text-gray-400 hover:text-white">Categories</Link></li>
                    <li><Link to="/products" className="text-gray-400 hover:text-white">Products</Link></li>
                    <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
                <ul className="space-y-2 text-gray-400">
                    <li>123 Grocery Street</li>
                    <li>City, State 10001</li>
                    <li>Email: info@localkart.com</li>
                    <li>Phone: (123) 456-7890</li>
                </ul>
            </div>
            <div>
                <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
                <div className="flex">
                    <input type="email" placeholder="Your email" className="p-2 rounded-l-lg text-gray-800 w-full" />
                </div>
            </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} LocalKart. All rights reserved.</p>
        </div>
    </footer>
);


// --- Main Home Component ---
const Home = () => {
    const navigate = useNavigate();

    const handleCitySearch = (city) => {
        navigate(`/products?city=${encodeURIComponent(city)}`);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 md:px-8 lg:px-16 py-8">
                
                <HeroSection onSearch={handleCitySearch} />

                <Section title="Popular Categories" onViewAllClick={() => navigate('/categories')}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {categoriesData.map(category => <CategoryCard key={category.id} category={category} onClick={() => navigate('/categories')} />)}
                    </div>
                </Section>
                
                <Section title="Fresh Fruits" onViewAllClick={() => navigate('/products')}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {productsData.slice(0, 5).map(product => <ProductCard key={product.id} product={product} onClick={() => navigate('/products')} />)}
                    </div>
                </Section>

                <Section title="Daily Essentials">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {productsData.slice(3, 8).map(product => <ProductCard key={product.id} product={product} onClick={() => navigate('/products')} />)}
                    </div>
                </Section>

                <CallToAction onNavigate={navigate} />
            </main>

            <AppFooter />
        </div>
    );
};

export default Home;