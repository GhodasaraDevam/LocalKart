import React from 'react';

const HeroBanner = () => {
  return (
    <section className="relative h-[500px] rounded-3xl overflow-hidden group shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
      <img
        alt="Fresh Produce Hero"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwucRHZpT78iAR11j3dOB2ihffCMGK6-JZpaZobP8xEflEwheTvRxMvWxFICT3k3zhFGZHGIftfNTuh9vXIKbZxcEgKQnIOq0WXVAR7h9y-SQPtxJ2fbYG_0iwuYv-rSgps34MOhYA7FjUt3rOXIzCSqW82G4QLtKwPkiq-0sB7C5-d38GpgTu8o_LXg8KBd4mIrsipno_k6hKGdnakGJ8wpY4AWoprT8wviR7U5CBS1Ct3tgJz_fV9mFnY62QnORCoNlqoAKAt-Y"
      />

      <div className="relative z-20 h-full flex flex-col justify-center px-12 max-w-2xl gap-6">
        <span className="inline-block px-4 py-1.5 bg-[#ec5b13] text-white text-xs font-bold uppercase tracking-widest rounded-full self-start">Limitless Freshness</span>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1]">
          Today's <br />
          <span className="text-[#ec5b13]">Top Deals</span>
        </h1>
        <p className="text-slate-200 text-lg md:text-xl font-medium max-w-lg leading-relaxed">
          Freshness delivered from local farms to your doorstep with up to 50% off on seasonal produce.
        </p>
        <div className="flex items-center gap-4">
          <button className="px-8 py-4 bg-[#ec5b13] hover:bg-[#ec5b13]/90 text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg shadow-[#ec5b13]/30" type="button">
            Shop All Deals
          </button>
          <button className="px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-xl font-bold transition-all border border-white/30" type="button">
            View Farmers
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
