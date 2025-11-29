import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/authContext';

// --- Custom Hook (No Change) ---
const useDetectOutsideClick = (el, initialState) => {
    const [isActive, setIsActive] = useState(initialState);
    
    useEffect(() => {
        const onClick = e => {
            if (el.current !== null && !el.current.contains(e.target)) {
                setIsActive(false); 
            }
        };

        if (isActive) {
            window.addEventListener('click', onClick);
        }

        return () => {
            window.removeEventListener('click', onClick);
        };
    }, [isActive, el]);

    return [isActive, setIsActive];
};


// --- Icon Components (No Change) ---
const CartIcon = () => (<svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>);
const ProfileIcon = () => (<svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5.121 17.804A11.955 11.955 0 0112 15c2.486 0 4.779.755 6.879 2.046M15 10a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
const LogoIcon = () => (<svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>);
const MenuIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>);
const CloseIcon = () => (<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>);


// --- Child Components (No Change) ---
const Logo = () => {
    const navigate = useNavigate();
    return (
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
            <LogoIcon />
            <span className="text-xl font-bold text-gray-800">LocalKart</span>
        </div>
    );
};

// Extracted Navigation Links for reuse
const NavLinks = ({ user, className }) => {
    const navLinks = [
        { path: "/", label: "Home", style: "text-gray-800 font-medium hover:text-blue-600" },
        { path: "/categories", label: "Categories", style: "text-gray-600 hover:text-blue-600" },
        { path: "/products", label: "Products", style: "text-gray-600 hover:text-blue-600" },
        { path: "/contact", label: "Contact", style: "text-gray-600 hover:text-blue-600" },
    ];

    return (
        <div className={className}>
            {navLinks.map(link => (
                <Link key={link.path} to={link.path} className={link.style}>{link.label}</Link>
            ))}
            {user?.role === 'SELLER' && (
                <>
                <Link to="/SellerDashboard" className="text-gray-600 hover:text-blue-600">Seller Dashboard</Link>
                <Link to="/seller/orders" className="text-gray-600 hover:text-blue-600">My Orders</Link>
                <Link to="/seller/order-history" className="text-gray-600 hover:text-blue-600">Order History</Link>
                </>
            )}
        </div>
    );
};

// New: Mobile Menu Component (No Change)
const MobileMenu = ({ user, isMenuOpen, onClose }) => {
    const menuClasses = `fixed top-0 left-0 w-64 h-full bg-white shadow-xl z-40 transform transition-transform duration-300 ease-in-out md:hidden`;
    const transformClass = isMenuOpen ? 'translate-x-0' : '-translate-x-full';
    const linkClasses = "block px-4 py-3 text-lg border-b border-gray-100 hover:bg-blue-50 transition";
    const linkClassesSeller = "block px-4 py-3 text-lg border-b border-gray-100 text-blue-600 hover:bg-blue-50 transition";

    return (
        <>
            <div className={`${menuClasses} ${transformClass}`} onClick={onClose}>
                <div className="p-4 flex items-center justify-between border-b">
                    <Logo />
                    <button onClick={onClose} className="text-gray-700 hover:text-gray-900 p-2">
                        <CloseIcon />
                    </button>
                </div>
                
                <div className="mt-4">
                    <Link to="/" onClick={onClose} className={linkClasses}>Home</Link>
                    <Link to="/categories" onClick={onClose} className={linkClasses}>Categories</Link>
                    <Link to="/products" onClick={onClose} className={linkClasses}>Products</Link>
                    <Link to="/contact" onClick={onClose} className={linkClasses}>Contact</Link>
                    
                    {user?.role === 'SELLER' && (
                        <>
                        <Link to="/SellerDashboard" onClick={onClose} className={linkClassesSeller}>Seller Dashboard</Link>
                        <Link to="/seller/orders" onClick={onClose} className={linkClassesSeller}>My Orders</Link>
                        <Link to="/seller/order-history" onClick={onClose} className={linkClassesSeller}>Order History</Link>
                        </>
                    )}
                </div>
            </div>
            {isMenuOpen && <div className="fixed inset-0 bg-black opacity-30 z-30 md:hidden" onClick={onClose}></div>}
        </>
    );
};


// Updated: NavigationWrapper only handles desktop navigation
const NavigationWrapper = ({ user }) => {
    return (
        // Desktop Navigation (visible only on md screens and up)
        <nav className="hidden md:flex items-center space-x-8">
            <NavLinks user={user} className="flex items-center space-x-8" />
        </nav>
    );
}

// --- ProfileDropdown Component (No Change) ---
const ProfileDropdown = ({ user, onLogout }) => {
    const navigate = useNavigate();
    return (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg py-2 z-50">
            <button
                onClick={() => navigate('/profile')}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            >
                My Profile
            </button>
            
            {user?.role === 'BUYER' && (
                <>
                <button
                    onClick={() => navigate('/my-orders')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                    My Orders
                </button>
                <button onClick={() => navigate('/order-history')} className="block w-full text-left px-4 py-2 hover:bg-gray-100">My Order History</button>
                </>
            )}

            <button
                onClick={onLogout}
                className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
            >
                Logout
            </button>
        </div>
    );
};

// --- UserActions Component (No Change) ---
const UserActions = ({ user, onLogout }) => {
    const navigate = useNavigate();
    const dropdownRef = useRef(null);
    const [showProfileMenu, setShowProfileMenu] = useDetectOutsideClick(dropdownRef, false);

    const handleLogout = () => {
        onLogout();
        setShowProfileMenu(false);
    };

    if (user) {
        return (
            <div className="flex items-center space-x-4">
                <button onClick={() => navigate('/cart')} className="relative p-2 rounded-full hover:bg-gray-100 transition" title="Cart">
                    <CartIcon />
                </button>
                <div className="relative" ref={dropdownRef}>
                    <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center hover:ring-2 hover:ring-blue-400 transition" title="Profile">
                        <ProfileIcon />
                    </button>
                    {showProfileMenu && <ProfileDropdown user={user} onLogout={handleLogout} />}
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/login')} className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition">Login</button>
            <button onClick={() => navigate('/signup')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Sign Up</button>
        </div>
    );
};


// --- Main Navbar Component (UPDATED) ---
const Navbar = () => {
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="py-4 px-6 md:px-12 lg:px-24 flex items-center justify-between bg-white shadow-sm sticky top-0 z-50">
            
            {/* 1. Left Side: Hamburger Menu (Mobile) and Logo */}
            <div className="flex items-center space-x-2 md:space-x-0">
                {/* Mobile Menu Icon (visible only on small screens) */}
                <button 
                    className="p-2 md:hidden text-gray-700 hover:bg-gray-100 rounded-lg transition"
                    onClick={() => setIsMenuOpen(true)}
                    aria-label="Open menu"
                >
                    <MenuIcon />
                </button>
                {/* Logo */}
                <Logo />
            </div>

            {/* 2. Center: Desktop Navigation */}
            <NavigationWrapper user={user} />

            {/* 3. Right Side: User Actions */}
            <UserActions user={user} onLogout={logout} />

            {/* Mobile Menu Component (remains the same slide-out) */}
            <MobileMenu 
                user={user} 
                isMenuOpen={isMenuOpen} 
                onClose={() => setIsMenuOpen(false)} 
            />
        </header>
    );
};

export default Navbar;