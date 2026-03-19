import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar';
import SiteFooter from './SiteFooter';
import { useToast } from '../context/ToastContext';
import DemoModeBanner from './ui/DemoModeBanner';
import main from '../assets/main.png';
import fruit from '../assets/strawberry.png';

const categoriesData = [
    { id: 1, name: 'Strawberries', imageUrl: fruit, icon: '🍓' },
    { id: 2, name: 'Raspberries', imageUrl: fruit, icon: '🫐' },
    { id: 3, name: 'Oranges', imageUrl: fruit, icon: '🍊' },
    { id: 4, name: 'Limes', imageUrl: fruit, icon: '🍈' },
    { id: 5, name: 'Grapefruits', imageUrl: fruit, icon: '🍇' },
    { id: 6, name: 'Apples', imageUrl: fruit, icon: '🍎' },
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

const featureCards = [
    { icon: 'auto_awesome', title: 'Smart Discovery', desc: 'AI-like search & category suggestions for faster selection.' },
    { icon: 'bolt', title: 'Lightning Checkout', desc: 'One-tap address, pickup mode and responsive order journey.' },
    { icon: 'travel_explore', title: 'Live Tracking', desc: 'Track orders on map with destination-level precision.' },
    { icon: 'verified_user', title: 'Secure by Design', desc: 'Protected APIs, role controls and production-ready safeguards.' },
];

const impactMetrics = [
    { title: 'Avg Delivery Time', value: '22 min', delta: '↓ 41% vs traditional' },
    { title: 'Local Seller Uplift', value: '+34%', delta: 'month-on-month growth' },
    { title: 'Order Success Rate', value: '98.2%', delta: 'reliable checkout flow' },
    { title: 'Repeat Customers', value: '62%', delta: 'strong retention signal' },
];

const categoryGradients = [
    'from-pink-100 to-rose-100 border-pink-200',
    'from-purple-100 to-violet-100 border-purple-200',
    'from-orange-100 to-amber-100 border-orange-200',
    'from-lime-100 to-green-100 border-lime-200',
    'from-cyan-100 to-sky-100 border-cyan-200',
    'from-red-100 to-pink-100 border-red-200',
];

const getProductTheme = (name = '') => {
    const lowerName = name.toLowerCase();

    if (lowerName.includes('apple')) return { emoji: '🍏', bg: 'from-emerald-100 to-lime-100 text-emerald-800' };
    if (lowerName.includes('banana')) return { emoji: '🍌', bg: 'from-amber-100 to-yellow-100 text-amber-800' };
    if (lowerName.includes('grape')) return { emoji: '🍇', bg: 'from-fuchsia-100 to-pink-100 text-fuchsia-800' };
    if (lowerName.includes('orange')) return { emoji: '🍊', bg: 'from-orange-100 to-amber-100 text-orange-800' };

    return { emoji: '🛒', bg: 'from-slate-100 to-slate-200 text-slate-700' };
};

const ProductVisual = ({ product }) => {
    const theme = getProductTheme(product.name);
    const usesPlaceholder = product.imageUrl?.includes('placehold.co');

    if (!usesPlaceholder) {
        return <img src={product.imageUrl} alt={product.name} className="w-full h-36 object-cover rounded-xl" />;
    }

    return (
        <div className={`w-full h-36 rounded-xl bg-gradient-to-br ${theme.bg} flex flex-col items-center justify-center`}>
            <span className="text-4xl mb-1">{theme.emoji}</span>
            <span className="text-sm font-bold tracking-wide px-3 text-center">{product.name.split(' ')[1] || product.name}</span>
        </div>
    );
};

const HeroSection = ({ onSearch }) => {
    const [city, setCity] = useState('');
    const toast = useToast();

    const handleSearchClick = () => {
        if (!city.trim()) {
            toast.info('Please enter a city name.');
            return;
        }
        onSearch(city);
    };

    return (
        <section className="relative overflow-hidden rounded-3xl border border-[#d9d6fe] bg-gradient-to-br from-[#eef0ff] via-[#f5f2ff] to-[#fff4e9] p-6 md:p-10 lg:p-14 mb-10 shadow-[0_20px_70px_-28px_rgba(91,74,245,0.45)] card-shimmer">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#6b4cf6]/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-12 -right-12 w-52 h-52 bg-[#ff9b5b]/20 blur-3xl rounded-full floating-soft" />

            <div className="relative flex flex-col lg:flex-row items-center gap-10">
                <div className="lg:w-1/2 text-center lg:text-left">
                    <span className="inline-flex items-center rounded-full border border-[#c6beff] bg-white/70 px-4 py-1 text-xs md:text-sm font-semibold text-[#5f45e8] mb-5 gradient-outline">
                        ⚡ 10-minute local grocery delivery
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
                        Shop from <span className="text-[#2f55f3]">trusted stores near you</span>
                    </h1>
                    <p className="text-slate-600 text-base md:text-lg mb-7 max-w-xl mx-auto lg:mx-0">
                        Fresh produce, daily essentials, and great deals from nearby local shops. Enter your city and start exploring.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                        <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="Enter your city"
                            className="flex-grow p-3.5 border bg-white border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6b4cf6] shadow-sm w-full sm:max-w-xs"
                        />
                        <button
                            onClick={handleSearchClick}
                            className="bg-[#2f55f3] text-white px-7 py-3.5 rounded-xl hover:bg-[#2548d3] transition duration-300 shadow-md w-full sm:w-auto font-semibold btn-glow hover-lift"
                        >
                            Find Products
                        </button>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start text-sm text-slate-600">
                        <span className="rounded-full px-3 py-1 bg-white/80 border border-slate-200">🍎 Farm fresh</span>
                        <span className="rounded-full px-3 py-1 bg-white/80 border border-slate-200">💸 Best local prices</span>
                        <span className="rounded-full px-3 py-1 bg-white/80 border border-slate-200">🛵 Fast delivery</span>
                    </div>
                </div>

                <div className="lg:w-1/2 flex justify-center lg:justify-end">
                    <div className="relative">
                        <div className="absolute inset-0 bg-white/40 rounded-[2rem] blur-2xl scale-95 floating-soft" />
                        <img src={main} alt="Delivery Illustration" className="relative w-auto h-auto max-h-[48vh] max-w-full rounded-[2rem]" />
                    </div>
                </div>
            </div>
        </section>
    );
};

const TrustMarquee = () => {
    const items = ['⭐ 4.8 User Rating', '🛍️ 1200+ Local Sellers', '⚡ Avg 22 min Delivery', '🔐 Secure Payments', '📍 Live Tracking'];

    return (
        <div className="mb-10 marquee-wrap rounded-2xl border border-slate-200 bg-white/80 p-3">
            <div className="marquee-row">
                {[...items, ...items].map((item, index) => (
                    <span key={`${item}-${index}`} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
};

const FeatureShowcase = () => (
    <section className="mb-12">
        <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Why LocalKart Feels Modern</h2>
            <span className="text-xs font-bold tracking-[0.15em] text-[#6b4cf6]">NEW UX</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featureCards.map((item, idx) => (
                <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.05 }}
                    className="gradient-outline rounded-2xl p-4 hover-lift card-shimmer"
                >
                    <span className="w-10 h-10 rounded-xl bg-[#ede9fe] text-[#6b4cf6] grid place-items-center mb-3">
                        <span className="material-symbols-outlined" style={{ fontSize: '19px' }}>{item.icon}</span>
                    </span>
                    <h3 className="font-bold text-slate-900 text-lg">{item.title}</h3>
                    <p className="text-slate-600 mt-2 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
            ))}
        </div>
    </section>
);

const SIHImpactSection = () => (
    <section className="mb-12 rounded-3xl border border-[#dce3f7] bg-white/80 p-5 md:p-7">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
            <div>
                <p className="text-xs font-bold tracking-[0.15em] text-[#5f49f3]">SIH IMPACT DASHBOARD</p>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-1">Measurable Outcomes for Hyperlocal Commerce</h2>
            </div>
            <span className="text-sm text-slate-500">Live-style sample metrics for demo presentation</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {impactMetrics.map((metric) => (
                <div key={metric.title} className="rounded-2xl border border-slate-200 bg-white p-4 hover-lift card-shimmer">
                    <p className="text-sm text-slate-500">{metric.title}</p>
                    <p className="text-3xl font-black text-slate-900 mt-2">{metric.value}</p>
                    <p className="text-xs text-emerald-600 font-semibold mt-2">{metric.delta}</p>
                </div>
            ))}
        </div>
    </section>
);

const DemoJourney = () => (
    <section className="mb-12 rounded-3xl border border-slate-200 bg-gradient-to-r from-[#0f172a] via-[#1d2b4d] to-[#21355f] p-5 md:p-7 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#c7d2fe]">JUDGE DEMO FLOW</p>
                <h2 className="text-2xl md:text-3xl font-extrabold mt-1">5-Minute SIH Storyline</h2>
            </div>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xs font-semibold rounded-full border border-white/30 px-4 py-2 hover:bg-white/10">
                Restart Demo
            </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
            {['1. Discover local store', '2. Smart filter & add cart', '3. Checkout with live location', '4. Track and validate delivery'].map((step) => (
                <div key={step} className="rounded-xl border border-white/20 bg-white/5 px-3 py-3 hover-lift">
                    {step}
                </div>
            ))}
        </div>
    </section>
);

const CategoryCard = ({ category, onClick, index }) => {
    const gradientClass = categoryGradients[index % categoryGradients.length];

    return (
        <div
            onClick={onClick}
            className={`bg-gradient-to-br ${gradientClass} border p-4 rounded-2xl shadow-sm flex flex-col items-center justify-center text-center hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer hover-lift card-shimmer`}
        >
            <div className="w-16 h-16 mb-3 rounded-full bg-white/80 border border-white shadow-sm flex items-center justify-center text-2xl">
                {category.icon}
            </div>
            <span className="text-slate-800 font-semibold">{category.name}</span>
        </div>
    );
};

const ProductCard = ({ product, onClick }) => (
    <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 hover-lift card-shimmer">
        <div className="rounded-xl bg-slate-50 p-2 mb-3 relative overflow-hidden">
            <span className="absolute top-2 right-2 text-[10px] font-bold bg-[#e9e6ff] text-[#5f45e8] px-2 py-1 rounded-full z-10">Popular</span>
            <ProductVisual product={product} />
        </div>
        <h3 className="font-semibold text-slate-800 leading-snug min-h-11">{product.name}</h3>
        <p className="text-slate-500 text-sm mb-2">{product.weight}</p>
        <div className="flex items-center justify-between">
            <span className="text-lg font-extrabold text-emerald-600">{product.price}</span>
            <button onClick={onClick} className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm hover:bg-emerald-200 transition duration-300 font-semibold">
                View
            </button>
    </div>
    </div>
);

const Section = ({ title, children, onViewAllClick }) => (
    <section className="mb-12">
        <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">{title}</h2>
            {onViewAllClick && (
                <button onClick={onViewAllClick} className="text-[#3457f5] hover:text-[#2344d1] font-semibold">View All</button>
            )}
        </div>
        <div className="rounded-3xl border border-slate-200/80 bg-white/70 p-4 md:p-5 shadow-sm hover-lift">
            {children}
        </div>
    </section>
);

const CallToAction = ({ onNavigate }) => (
    <section className="rounded-3xl p-6 md:p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between mb-12 shadow-[0_16px_45px_-24px_rgba(17,24,39,0.5)] border border-slate-200 bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#334155]">
        <div className="md:w-2/3 text-center md:text-left mb-6 md:mb-0">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-2">Ready to stock up your kitchen?</h2>
            <p className="text-slate-200 text-base md:text-lg">Get fresh groceries delivered fast from trusted local stores.</p>
        </div>
        <div className="md:w-1/3 flex justify-center md:justify-end">
            <button onClick={() => onNavigate('/products')} className="bg-white text-slate-900 px-6 py-3 rounded-xl hover:bg-slate-100 transition duration-300 shadow-md font-semibold hover-lift">
                Shop Now
            </button>
        </div>
    </section>
);

const Home = () => {
    const navigate = useNavigate();

    const openCategory = (categoryName) => {
        const normalized = String(categoryName || '').trim();
        if (!normalized) {
            navigate('/products');
            return;
        }
        navigate(`/products?category=${encodeURIComponent(normalized)}`);
    };

    const openProduct = (productName) => {
        const normalized = String(productName || '').trim();
        if (!normalized) {
            navigate('/products');
            return;
        }
        navigate(`/products?search=${encodeURIComponent(normalized)}`);
    };

    const handleCitySearch = (city) => {
        navigate(`/products?city=${encodeURIComponent(city)}`);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#fbfcff] to-[#f4f7ff] flex flex-col">
            <Navbar />

            <main className="flex-grow container mx-auto px-4 md:px-8 lg:px-16 py-8 md:py-10">
                <DemoModeBanner />
                <HeroSection onSearch={handleCitySearch} />
                <TrustMarquee />
                <FeatureShowcase />
                <SIHImpactSection />
                <DemoJourney />

                <Section title="Popular Categories" onViewAllClick={() => navigate('/categories')}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {categoriesData.map((category, index) => (
                            <CategoryCard
                                key={category.id}
                                category={category}
                                index={index}
                                onClick={() => openCategory(category.name)}
                            />
                        ))}
                    </div>
                </Section>

                <Section title="Fresh Fruits" onViewAllClick={() => openCategory('Fruits & Vegetables')}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {productsData.slice(0, 5).map((product) => (
                            <ProductCard key={product.id} product={product} onClick={() => openProduct(product.name)} />
                        ))}
                    </div>
                </Section>

                <Section title="Daily Essentials" onViewAllClick={() => openCategory('Daily Essentials')}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {productsData.slice(3, 8).map((product) => (
                            <ProductCard key={product.id} product={product} onClick={() => openProduct(product.name)} />
                        ))}
                    </div>
                </Section>

                <CallToAction onNavigate={navigate} />
            </main>

            <SiteFooter />
        </div>
    );
};

export default Home;