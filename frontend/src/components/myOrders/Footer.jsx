import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-24 bg-[#07071a] text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#6b4cf6] flex items-center justify-center">
                <span className="material-symbols-outlined text-white" style={{ fontSize: '18px' }}>
                  shopping_bag
                </span>
              </div>
              <span className="text-white font-bold text-2xl">LocalKart</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Bringing your neighborhood stores to your doorstep with lightning-fast delivery and local love.
            </p>
            <div className="flex gap-3 mt-5">
              <button className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center" type="button">
                <span className="material-symbols-outlined text-slate-300" style={{ fontSize: '16px' }}>share</span>
              </button>
              <button className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center" type="button">
                <span className="material-symbols-outlined text-slate-300" style={{ fontSize: '16px' }}>public</span>
              </button>
            </div>
          </div>

          <div>
            <h4 className="text-sm tracking-widest text-white font-semibold mb-4">QUICK LINKS</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>About Us</li>
              <li>Partner Stores</li>
              <li>Careers</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-widest text-white font-semibold mb-4">HELP & SUPPORT</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>Help Center</li>
              <li>Refund Policy</li>
              <li>Terms of Service</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm tracking-widest text-white font-semibold mb-4">NEWSLETTER</h4>
            <p className="text-sm text-slate-400 mb-4">Subscribe for weekly deals and fresh updates.</p>
            <div className="flex">
              <input className="flex-1 bg-[#111a34] border border-[#1f2a4d] rounded-l-lg px-4 py-2 text-sm text-slate-200 placeholder:text-slate-500" placeholder="Your email" type="email" />
              <button className="w-10 bg-[#6b4cf6] rounded-r-lg text-white" type="button">➤</button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#1a2240] mt-10 pt-6 flex flex-col md:flex-row justify-between text-xs text-slate-500">
          <p>© 2023 LocalKart Hyperlocal Marketplace. All rights reserved.</p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <span>Privacy</span>
            <span>Cookies</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
