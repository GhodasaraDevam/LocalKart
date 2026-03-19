import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const LocalKartLogo = ({ size = 40 }) => (
  <div className="relative flex items-center gap-3 group">
    <svg className="drop-shadow-sm" fill="none" height={size} viewBox="0 0 40 40" width={size} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="logo-grad-shop-navbar" x1="0" x2="40" y1="0" y2="40">
          <stop className="logo-svg-gradient-stop-1" offset="0%" />
          <stop className="logo-svg-gradient-stop-2" offset="100%" />
        </linearGradient>
      </defs>
      <path d="M20 2L5 14H35L20 2Z" fill="url(#logo-grad-shop-navbar)" />
      <path d="M8 16H32V30C32 32.2091 30.2091 34 28 34H12C9.79086 34 8 32.2091 8 30V16Z" fill="url(#logo-grad-shop-navbar)" fillOpacity="0.9" />
      <path d="M20 38L17 34H23L20 38Z" fill="url(#logo-grad-shop-navbar)" />
      <path d="M14 16V13C14 9.68629 16.6863 7 20 7C23.3137 7 26 9.68629 26 13V16" opacity="0.5" stroke="white" strokeLinecap="round" strokeWidth="2" />
    </svg>
    <h1 className="text-2xl font-black tracking-tighter logo-gradient">LocalKart</h1>
  </div>
);

const Navbar = () => {
  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop Groceries' },
    { to: '/deals', label: 'Deals' },
    { to: '/my-orders', label: 'Orders' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-white/80 backdrop-blur-md px-4 md:px-10 lg:px-20 py-3">
      <div className="flex items-center justify-between max-w-7xl mx-auto gap-4">
        <div className="flex items-center gap-8 shrink-0">
          <div className="flex items-center gap-2 text-primary">
            <LocalKartLogo />
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="flex w-full items-center bg-primary/5 rounded-lg px-4 py-2 border border-primary/10">
            <span className="material-symbols-outlined text-slate-400">search</span>
            <input className="w-full border-none bg-transparent focus:ring-0 text-sm placeholder:text-slate-400" placeholder="Search fresh produce nearby..." type="text" />
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-primary border-b-2 border-primary text-sm font-semibold pb-1'
                  : 'text-slate-600 hover:text-primary transition-colors text-sm font-medium'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-lg bg-primary/5 text-slate-700 hover:bg-primary/20 transition-all" type="button">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button className="p-2 rounded-lg bg-primary/5 text-slate-700 hover:bg-primary/20 transition-all relative" type="button">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] flex items-center justify-center rounded-full font-bold">3</span>
          </button>
          <div className="h-8 w-[1px] bg-slate-200 mx-1" />
          <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center overflow-hidden">
            <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9ilLK6ydkSIfrekwIWxY-xXJ7hkt1sbdsGEDMXf2LPN3XLraFe74rd9Vvpmc-Z4dIPDNRxogmGiwDk78PFIrg96Mf2YMcX-e1m_9uqTA0hpNA9RTdTciLLr0NWJR1wsKVi32boX6BJ3TmgPUTiZnThDnXO03FECDRq5RCaWjf-QkZ4jK8ke_nTuuenw8dMBo7XIzrF_CNRqCK2-7qCfaGhgJr9FuwryiDGpIXyoJrRkKlZ-v7UFJVqy4Sx7fdCImeQEfiva8iueU" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
