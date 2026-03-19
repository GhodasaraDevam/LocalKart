import React from 'react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onAddToCart, isFavorite, onToggleFavorite, isAdding = false }) => {
  const title = product.title || product.name;
  const image = product.image || product.imageUrl;
  const priceValue = Number(product.price || 0);
  const oldPriceValue = Number(product.oldPrice || priceValue + 1);
  const displayPrice = typeof product.price === 'string' ? product.price : `₹${priceValue.toFixed(2)}`;
  const displayOldPrice = typeof product.oldPrice === 'string' ? product.oldPrice : `₹${oldPriceValue.toFixed(2)}`;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.18 }}
      className="glass-card group rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 card-shimmer"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={image} />
        <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">{product.badge}</span>
        <button
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite?.(product.id);
          }}
          className={isFavorite ? 'absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-red-500 transition-colors cursor-pointer' : 'absolute top-3 left-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors cursor-pointer'}
          type="button"
        >
            <span className="material-symbols-outlined text-xl">favorite</span>
        </button>
      </div>
      <div className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{product.category}</p>
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-amber-400 text-sm fill-current">star</span>
            <span className="text-xs font-bold">{product.rating}</span>
          </div>
        </div>
        <h3 className="text-slate-900 font-bold leading-tight">{title}</h3>
        <p className="text-xs text-slate-500 flex items-center gap-1">
          <span className="material-symbols-outlined text-[14px]">storefront</span>
          {product.shop}
        </p>
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900">{displayPrice}</span>
            <span className="text-xs text-slate-400 line-through">{displayOldPrice}</span>
          </div>
          <button onClick={() => onAddToCart?.(product)} className="min-w-11 p-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed hover-lift" type="button" disabled={isAdding}>
            <span className="material-symbols-outlined">{isAdding ? 'hourglass_top' : 'add'}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
