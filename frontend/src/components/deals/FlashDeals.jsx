import React from 'react';
import DealCard from './DealCard';

const FlashDeals = ({ items, countdown, onAddToCart }) => {
  return (
    <section className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-[#ec5b13]/20 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
        <span className="material-symbols-outlined text-9xl">bolt</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-[#ec5b13] font-bold">bolt</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Flash Deals</h2>
          </div>
          <p className="text-slate-600 text-lg">Hurry! Limited quantities available for a short time.</p>
        </div>

        <div className="flex gap-4">
          {[
            [countdown.hours, 'Hours'],
            [countdown.mins, 'Mins'],
            [countdown.secs, 'Secs'],
          ].map(([value, label]) => (
            <div className="flex flex-col items-center" key={label}>
              <div className="w-16 h-16 bg-[#ec5b13]/10 border border-[#ec5b13]/30 rounded-2xl flex items-center justify-center mb-2">
                <p className="text-2xl font-black text-[#ec5b13]">{value}</p>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        {items.map((item) => (
          <DealCard key={item.id || item.title} item={item} onAdd={onAddToCart} />
        ))}
      </div>
    </section>
  );
};

export default FlashDeals;
