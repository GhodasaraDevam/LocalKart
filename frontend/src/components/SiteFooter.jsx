import React from 'react';
import { Link } from 'react-router-dom';

const FooterLogo = () => (
  <div className="flex items-center gap-3">
    <svg fill="none" height="32" viewBox="0 0 40 40" width="32" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="logo-grad-global-footer" x1="0" x2="40" y1="0" y2="40">
          <stop offset="0%" stopColor="#6C4DF6" />
          <stop offset="100%" stopColor="#FF7A18" />
        </linearGradient>
      </defs>
      <path d="M20 2L5 14H35L20 2Z" fill="url(#logo-grad-global-footer)" />
      <path d="M8 16H32V30C32 32.2091 30.2091 34 28 34H12C9.79086 34 8 32.2091 8 30V16Z" fill="url(#logo-grad-global-footer)" />
      <path d="M20 38L17 34H23L20 38Z" fill="url(#logo-grad-global-footer)" />
    </svg>
    <h2 className="text-xl font-bold text-white">LocalKart</h2>
  </div>
);

const SiteFooter = () => {
  return (
    <footer className="text-slate-400 pt-16 pb-8 px-4 md:px-10 lg:px-20 mt-20" style={{ backgroundColor: '#0B0A15' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
        <div className="space-y-6">
          <FooterLogo />
          <p className="text-sm leading-relaxed">
            Fresh groceries, daily essentials, and local deals delivered quickly from trusted nearby stores.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link className="hover:text-primary transition-colors" to="/">Home</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/products">Shop Groceries</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/deals">Daily Deals</Link></li>
            <li><Link className="hover:text-primary transition-colors" to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Help &amp; Support</h4>
          <ul className="space-y-4 text-sm">
            <li><span className="hover:text-primary transition-colors">Shipping Policy</span></li>
            <li><span className="hover:text-primary transition-colors">Returns &amp; Refunds</span></li>
            <li><span className="hover:text-primary transition-colors">Help Center</span></li>
            <li><span className="hover:text-primary transition-colors">Store Locator</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Join our Newsletter</h4>
          <p className="text-sm mb-4">Get updates on new local sellers and exclusive discounts.</p>
          <div className="flex flex-col gap-3">
            <input className="border-none rounded-lg px-4 py-3 text-sm focus:ring-1 focus:ring-primary w-full" placeholder="Email address" style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'white' }} type="email" />
            <button className="bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg transition-all" type="button">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest">
        <p>© {new Date().getFullYear()} LocalKart. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="hover:text-white transition-colors">Privacy Policy</span>
          <span className="hover:text-white transition-colors">Terms of Service</span>
          <span className="hover:text-white transition-colors">Cookie Settings</span>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;