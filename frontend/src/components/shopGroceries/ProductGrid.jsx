import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, sortBy, onSortChange, onAddToCart, isFavorite, onToggleFavorite, addingProductId }) => {
  const [visibleCount, setVisibleCount] = React.useState(6);

  React.useEffect(() => {
    setVisibleCount(6);
  }, [products.length, sortBy]);

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  return (
    <section className="flex-1">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Shop Groceries</h2>
          <p className="text-sm text-slate-500">Showing {products.length} products from local sellers</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-500">Sort by:</span>
          <div className="relative">
            <select value={sortBy} onChange={(e) => onSortChange?.(e.target.value)} className="appearance-none bg-white border border-slate-200 rounded-lg px-4 py-2 pr-10 text-sm focus:ring-primary focus:border-primary">
              <option value="Popularity">Popularity</option>
              <option value="Price: Low to High">Price: Low to High</option>
              <option value="Price: High to Low">Price: High to Low</option>
              <option value="Newest First">Newest First</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">expand_more</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {visibleProducts.map((item) => (
          <ProductCard
            key={item.id || item.title}
            product={item}
            onAddToCart={onAddToCart}
            isFavorite={isFavorite?.(item.id)}
            onToggleFavorite={onToggleFavorite}
            isAdding={Number(addingProductId) === Number(item.id)}
          />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        {hasMore ? (
          <button onClick={() => setVisibleCount((prev) => prev + 6)} className="px-8 py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300" type="button">
            Load More Products
          </button>
        ) : (
          <button className="px-8 py-3 rounded-xl border-2 border-slate-300 text-slate-500 font-bold transition-all duration-300" type="button" disabled>
            No More Products
          </button>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
