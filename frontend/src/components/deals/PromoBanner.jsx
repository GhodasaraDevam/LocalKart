import React from 'react';

const PromoBanner = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-[#ec5b13]/10 rounded-[40px] p-8 md:p-16 border border-[#ec5b13]/10 overflow-hidden relative">
      <div className="absolute -bottom-20 -left-20 size-80 bg-[#ec5b13]/5 rounded-full blur-3xl" />
      <div className="relative z-10 space-y-6">
        <h2 className="text-4xl md:text-5xl font-black leading-tight">
          Stock Up &amp; <span className="text-[#ec5b13]">Save Big</span> on Pantry Essentials
        </h2>
        <p className="text-lg text-slate-600 max-w-md">Get up to 30% off on all premium grains, oils, and spices this week only.</p>
        <div className="flex flex-wrap gap-4">
          <button className="px-8 py-3 bg-[#ec5b13] text-white rounded-xl font-bold shadow-lg shadow-[#ec5b13]/20 hover:scale-105 transition-transform" type="button">
            Shop Pantry
          </button>
          <button className="px-8 py-3 bg-white text-slate-800 rounded-xl font-bold border border-slate-200 hover:bg-slate-50 transition-colors" type="button">
            See Categories
          </button>
        </div>
      </div>
      <div className="relative h-64 md:h-96">
        <img
          alt="Pantry Items"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-full h-full object-contain drop-shadow-2xl"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs-Aknm1h-uVvEfBVQ9xHtyc4pG9skLqay5wd9qHaZ5Vc_BBQIe-M58WyLpFmC2-A931ydtbWd9pdwDjx8DCeNynWzZKSxWffyPiqasGwNRzv7giA7SHtuaqm2wHHcgmn_NHWl3qbHlcmpdO95yT2kodvtF76QtuiaTPgV1Clzjh8Du4b_StA8yqzTrTPIsnKoxOQWHu3wOWF97yH6lQOu6u8aMMaL38awTU4nmCqS8SJFDNS4uUB2zCvW4NpoJt6VHZUgAxNG6vM"
        />
      </div>
    </section>
  );
};

export default PromoBanner;
