import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoriteContext';
import { useDemoMode } from '../context/DemoModeContext';

// LocalKart Logo — gradient SVG + gradient text
const LocalKartLogo = () => (
  <Link to="/" className="flex items-center gap-2 shrink-0">
    <svg fill="none" height="40" viewBox="0 0 40 40" width="40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="nav-logo-grad" x1="0" x2="40" y1="0" y2="40">
          <stop offset="0%" stopColor="#6C4DF6" />
          <stop offset="100%" stopColor="#FF7A18" />
        </linearGradient>
      </defs>
      <path d="M20 2L5 14H35L20 2Z" fill="url(#nav-logo-grad)" />
      <path d="M8 16H32V30C32 32.2091 30.2091 34 28 34H12C9.79086 34 8 32.2091 8 30V16Z" fill="url(#nav-logo-grad)" fillOpacity="0.9" />
      <path d="M20 38L17 34H23L20 38Z" fill="url(#nav-logo-grad)" />
      <path d="M14 16V13C14 9.68629 16.6863 7 20 7C23.3137 7 26 9.68629 26 13V16" opacity="0.5" stroke="white" strokeLinecap="round" strokeWidth="2" />
    </svg>
    <span className="text-2xl font-black tracking-tighter logo-gradient">LocalKart</span>
  </Link>
);

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { favoritesCount } = useFavorites();
  const { isDemoMode, setDemoMode } = useDemoMode();
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchQuery(params.get('search') || '');
  }, [location.pathname, location.search]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Shop Groceries' },
    { path: '/deals', label: 'Deals' },
    { path: '/my-orders', label: 'Orders' },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/products?search=' + encodeURIComponent(searchQuery.trim()));
      return;
    }
    navigate('/products');
  };

  const handleLogout = () => {
    setShowProfileMenu(false);
    logout();
  };

  const isActive = (path) => location.pathname === path;
  const isFavoritesRoute = location.pathname === '/products' && new URLSearchParams(location.search).get('favorites') === '1';

  return (
    <header style={{ backdropFilter: 'blur(12px)' }} className="sticky top-0 z-50 w-full bg-white/80 border-b border-[rgba(107,76,246,0.1)] px-4 md:px-10 lg:px-20 py-3 card-shimmer">
      <div className="flex items-center justify-between max-w-7xl mx-auto gap-4">

        {/* Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button className="p-2 lg:hidden text-slate-600 hover:bg-[rgba(107,76,246,0.08)] rounded-lg transition" onClick={() => setMobileMenuOpen(true)}>
            <span className="material-symbols-outlined">menu</span>
          </button>
          <LocalKartLogo />
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="flex w-full items-center bg-[rgba(107,76,246,0.05)] rounded-lg px-4 py-2 border border-[rgba(107,76,246,0.1)] gap-2">
            <span className="material-symbols-outlined text-slate-400" style={{ fontSize: '20px' }}>search</span>
            <input
              className="w-full bg-transparent focus:outline-none text-sm text-slate-800 placeholder:text-slate-400"
              placeholder="Search fresh produce nearby..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="text-xs font-semibold text-primary hover:text-primary/80">Go</button>
          </div>
        </form>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={isActive(link.path)
                ? 'text-[#6b4cf6] text-sm font-semibold pb-1 bg-[#ede9fe] px-3 py-1.5 rounded-full'
                : 'text-slate-600 hover:text-[#6b4cf6] transition-colors text-sm font-medium hover:bg-[#f2f0ff] px-3 py-1.5 rounded-full'}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDemoMode(!isDemoMode)}
            className={isDemoMode ? 'px-3 h-9 rounded-full bg-[#5f49f3] text-white text-xs font-bold tracking-wide hover-lift' : 'px-3 h-9 rounded-full border border-[#dbe1ef] text-[#4b5563] text-xs font-bold tracking-wide hover:bg-[#f7f8ff]'}
            type="button"
            title="Toggle Demo Mode"
          >
            {isDemoMode ? 'DEMO ON' : 'DEMO MODE'}
          </button>
          <button onClick={() => navigate('/products?favorites=1')} className={isFavoritesRoute ? 'p-2 rounded-lg bg-[rgba(107,76,246,0.15)] text-[#6b4cf6] hover:bg-[rgba(107,76,246,0.2)] transition-all relative hover-lift' : 'p-2 rounded-lg bg-[rgba(107,76,246,0.05)] text-slate-700 hover:bg-[rgba(107,76,246,0.15)] transition-all relative hover-lift'}>
            <span className="material-symbols-outlined">favorite</span>
            {favoritesCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#6b4cf6] text-white text-[10px] flex items-center justify-center rounded-full font-bold leading-none">
                {favoritesCount > 9 ? '9+' : favoritesCount}
              </span>
            )}
          </button>
          <button onClick={() => navigate('/cart')} className="p-2 rounded-lg bg-[rgba(107,76,246,0.05)] text-slate-700 hover:bg-[rgba(107,76,246,0.15)] transition-all relative hover-lift">
            <span className="material-symbols-outlined">shopping_cart</span>
            {totalItems > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-[#6b4cf6] text-white text-[10px] flex items-center justify-center rounded-full font-bold leading-none">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </button>
          <div className="h-8 w-px bg-slate-200 mx-1" />

          {user ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-10 h-10 rounded-full bg-[rgba(107,76,246,0.15)] border-2 border-[rgba(107,76,246,0.25)] flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-[rgba(107,76,246,0.4)] transition"
              >
                {user.picture
                  ? <img src={user.picture} alt="Profile" className="w-full h-full object-cover" />
                  : <span className="material-symbols-outlined text-[#6b4cf6]" style={{ fontSize: '22px' }}>person</span>
                }
              </button>
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-100 rounded-xl shadow-xl py-2 z-50">
                  <div className="px-4 py-3 border-b border-slate-100">
                    <p className="text-sm font-semibold text-slate-800 truncate">{user.name || 'User'}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                  <button onClick={() => { navigate('/profile'); setShowProfileMenu(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[rgba(107,76,246,0.05)] transition">My Profile</button>
                  {user.role === 'BUYER' && (
                    <>
                      <button onClick={() => { navigate('/my-orders'); setShowProfileMenu(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[rgba(107,76,246,0.05)] transition">My Orders</button>
                      <button onClick={() => { navigate('/order-history'); setShowProfileMenu(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[rgba(107,76,246,0.05)] transition">Order History</button>
                    </>
                  )}
                  {user.role === 'SELLER' && (
                    <>
                      <button onClick={() => { navigate('/SellerDashboard'); setShowProfileMenu(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[rgba(107,76,246,0.05)] transition">Seller Dashboard</button>
                      <button onClick={() => { navigate('/seller/orders'); setShowProfileMenu(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[rgba(107,76,246,0.05)] transition">Manage Orders</button>
                      <button onClick={() => { navigate('/seller/order-history'); setShowProfileMenu(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[rgba(107,76,246,0.05)] transition">Order History</button>
                    </>
                  )}
                  {user.role === 'ADMIN' && (
                    <button onClick={() => { navigate('/admin/dashboard'); setShowProfileMenu(false); }} className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-[rgba(107,76,246,0.05)] transition">Admin Dashboard</button>
                  )}
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition">Logout</button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button onClick={() => navigate('/login')} className="px-3 py-1.5 text-sm text-[#6b4cf6] font-medium hover:bg-[rgba(107,76,246,0.08)] rounded-lg transition hover-lift">Login</button>
              <button onClick={() => navigate('/signup')} className="px-3 py-1.5 text-sm bg-[#6b4cf6] text-white font-medium rounded-lg hover:bg-[rgba(107,76,246,0.9)] transition btn-glow hover-lift">Sign Up</button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-out Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 bg-white h-full shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <LocalKartLogo />
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg hover:bg-slate-100 transition">
                <span className="material-symbols-outlined text-slate-600">close</span>
              </button>
            </div>
            <form onSubmit={(e) => { handleSearch(e); setMobileMenuOpen(false); }} className="p-4 border-b border-slate-100">
              <div className="flex items-center bg-[rgba(107,76,246,0.05)] rounded-lg px-3 py-2 border border-[rgba(107,76,246,0.1)] gap-2">
                <span className="material-symbols-outlined text-slate-400" style={{ fontSize: '18px' }}>search</span>
                <input className="w-full bg-transparent text-sm focus:outline-none placeholder:text-slate-400" placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <button type="submit" className="text-xs font-semibold text-primary hover:text-primary/80">Go</button>
              </div>
            </form>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} onClick={() => setMobileMenuOpen(false)}
                  className={'flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition ' + (isActive(link.path) ? 'bg-[rgba(107,76,246,0.1)] text-[#6b4cf6]' : 'text-slate-700 hover:bg-slate-50')}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </header>
  );
};

export default Navbar;
