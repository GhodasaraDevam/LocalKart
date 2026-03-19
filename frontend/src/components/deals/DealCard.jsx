import React from 'react';
import { motion } from 'framer-motion';

const DealCard = ({ item, onAdd }) => {
  return (
    <motion.div whileHover={{ y: -4 }} className="bg-white/50 rounded-2xl p-4 group relative overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="absolute top-3 right-3 z-10">
        <span className="bg-[#ec5b13] text-white text-[10px] font-black px-2 py-1 rounded-md uppercase">{item.badge}</span>
      </div>
      <div className="aspect-square rounded-xl overflow-hidden mb-4">
        <img alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.image} />
      </div>
      <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
      <p className="text-xs text-slate-500 mb-4">{item.subtitle}</p>
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[#ec5b13] font-black text-xl">{item.price}</span>
          <span className="text-slate-400 line-through text-sm ml-2">{item.oldPrice}</span>
        </div>
        <button onClick={() => onAdd?.(item)} className="p-2 bg-[#ec5b13] text-white rounded-lg hover:bg-[#ec5b13]/90 transition-colors" type="button">
          <span className="material-symbols-outlined text-sm">add</span>
        </button>
      </div>
    </motion.div>
  );
};

export default DealCard;
