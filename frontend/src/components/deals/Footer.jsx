import React from 'react';

const Footer = () => {
  return (
    <footer className="py-16 mt-24" style={{ backgroundColor: '#0B0A15' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-lg flex items-center justify-center text-white">
                <svg fill="none" height="24" viewBox="0 0 40 40" width="24" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="logo-grad-deals-footer-reusable" x1="0%" x2="100%" y1="0%" y2="100%">
                      <stop offset="0%" stopColor="#4B0082" />
                      <stop offset="100%" stopColor="#FF5F1F" />
                    </linearGradient>
                  </defs>
                  <path d="M20 4L4 16H36L20 4Z" fill="url(#logo-grad-deals-footer-reusable)" />
                  <path d="M8 18H32V30C32 32.2 30.2 34 28 34H12C9.8 34 8 32.2 8 30V18Z" fill="url(#logo-grad-deals-footer-reusable)" opacity="0.8" />
                  <circle cx="20" cy="24" fill="white" r="4" />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-white">LocalKart</h2>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Your community's favorite hyperlocal marketplace for fresh groceries and daily essentials, delivered in minutes.</p>
            <div className="flex gap-4">
              {['public', 'camera_alt', 'chat'].map((icon) => (
                <a className="size-10 rounded-full bg-white/10 flex items-center justify-center text-slate-400 hover:text-[#ec5b13] transition-colors shadow-sm" href="#" key={icon}>
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-slate-100">Quick Links</h3>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Find a Store</a></li>
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Refer a Friend</a></li>
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Become a Seller</a></li>
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Career Opportunities</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-slate-100">Customer Support</h3>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Help Center</a></li>
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Returns &amp; Refunds</a></li>
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Shipping Info</a></li>
              <li><a className="hover:text-[#ec5b13] transition-colors" href="#">Track Order</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-6 text-slate-100">Our App</h3>
            <p className="text-sm text-slate-500 mb-6">Scan to download our mobile app for faster ordering and exclusive deals.</p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 bg-black text-white p-3 rounded-xl border border-white/10">
                <span className="material-symbols-outlined text-3xl">phone_iphone</span>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Download on the</p>
                  <p className="text-sm font-bold">App Store</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-black text-white p-3 rounded-xl border border-white/10">
                <span className="material-symbols-outlined text-3xl">android</span>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Get it on</p>
                  <p className="text-sm font-bold">Google Play</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">© 2024 LocalKart Technologies Inc. All rights reserved.</p>
          <div className="flex gap-8 text-xs text-slate-500 font-medium">
            <a className="hover:text-slate-100 transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-slate-100 transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-slate-100 transition-colors" href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
