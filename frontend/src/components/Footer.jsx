import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const FooterLogo = () => (
  <div className="flex items-center gap-3">
    <svg fill="none" height="34" viewBox="0 0 40 40" width="34" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient gradientUnits="userSpaceOnUse" id="footer-logo-grad" x1="0" x2="40" y1="0" y2="40">
          <stop offset="0%" stopColor="#6C4DF6" />
          <stop offset="100%" stopColor="#FF7A18" />
        </linearGradient>
      </defs>
      <path d="M20 2L5 14H35L20 2Z" fill="url(#footer-logo-grad)" />
      <path d="M8 16H32V30C32 32.2091 30.2091 34 28 34H12C9.79086 34 8 32.2091 8 30V16Z" fill="url(#footer-logo-grad)" fillOpacity="0.9" />
      <path d="M20 38L17 34H23L20 38Z" fill="url(#footer-logo-grad)" />
    </svg>
    <h2 className="text-xl font-bold text-white">LocalKart</h2>
  </div>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const toast = useToast();

  const quickLinks = [
    { label: 'Find a Store', to: '#' },
    { label: 'Become a Seller', to: '/signup' },
    { label: 'Daily Deals', to: '#' },
    { label: 'Fresh Harvest', to: '/products' },
  ];

  const helpLinks = [
    { label: 'Shipping Policy', to: '#' },
    { label: 'Returns & Refunds', to: '#' },
    { label: 'Help Center', to: '#' },
    { label: 'Contact Us', to: '/contact' },
  ];

  const socialIcons = [
    { icon: 'social_leaderboard' },
    { icon: 'alternate_email' },
    { icon: 'smart_display' },
  ];

  const handleSubscribe = () => {
    if (email.trim()) {
      toast.success('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <footer className="text-slate-400 pt-16 pb-8 px-4 md:px-10 lg:px-20 mt-20" style={{ backgroundColor: '#0B0A15' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">

        {/* Brand */}
        <div className="space-y-6">
          <FooterLogo />
          <p className="text-sm leading-relaxed">
            Your community's favorite hyperlocal marketplace. Bringing fresh, local groceries from the neighborhood straight to your doorstep.
          </p>
          <div className="flex gap-4">
            {socialIcons.map(({ icon }) => (
              <a
                key={icon}
                href="#"
                className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-[#6b4cf6] transition-colors"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              >
                <span className="material-symbols-outlined text-white" style={{ fontSize: '20px' }}>{icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-[#6b4cf6] transition-colors">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Help & Support */}
        <div>
          <h4 className="text-white font-bold mb-6">Help &amp; Support</h4>
          <ul className="space-y-4 text-sm">
            {helpLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="hover:text-[#6b4cf6] transition-colors">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-6">Join our Newsletter</h4>
          <p className="text-sm mb-4 leading-relaxed">Get updates on new local sellers and exclusive discounts.</p>
          <div className="flex flex-col gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#6b4cf6] w-full"
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: 'white', border: 'none' }}
              onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
            />
            <button
              onClick={handleSubscribe}
              className="font-bold py-3 rounded-lg transition-all text-white text-sm"
              style={{ backgroundColor: '#6b4cf6' }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = 'rgba(107,76,246,0.85)')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = '#6b4cf6')}
            >
              Subscribe Now
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium uppercase tracking-widest">
        <p>© 2024 LocalKart. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
