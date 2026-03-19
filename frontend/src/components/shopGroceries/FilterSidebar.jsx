import React from 'react';

const iconByCategoryName = (name = '') => {
  const key = String(name).toLowerCase();
  if (key.includes('fruit')) return 'eco';
  if (key.includes('vegetable')) return 'nutrition';
  if (key.includes('dairy') || key.includes('egg')) return 'egg_alt';
  if (key.includes('bakery') || key.includes('bread')) return 'bakery_dining';
  if (key.includes('drink') || key.includes('beverage')) return 'local_drink';
  return 'grocery';
};

const FilterSidebar = ({
  categories = [],
  categorySearch,
  selectedCategory,
  maxPrice,
  maxPriceLimit,
  rating,
  onCategorySearch,
  onCategorySelect,
  onPriceChange,
  onRatingChange,
  onClear,
}) => {
  const visibleCategories = categories
    .filter((item) => String(item || '').toLowerCase().includes((categorySearch || '').toLowerCase()))
    .map((item) => ({ key: item, icon: iconByCategoryName(item) }));

  return (
    <aside className="hidden lg:flex flex-col w-72 shrink-0 gap-6">
      <div className="glass-card rounded-xl p-6 shadow-sm sticky top-24">
        <h1 className="text-slate-900 text-lg font-bold mb-4">Filters</h1>
        <div className="space-y-6">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
            <input value={categorySearch} onChange={(e) => onCategorySearch?.(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-primary/5 border-none rounded-lg text-sm focus:ring-1 focus:ring-primary" placeholder="Search product or category" type="text" />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Categories</p>
            {visibleCategories.length === 0 && (
              <p className="text-xs text-slate-500">No matching category</p>
            )}
            {visibleCategories.map((item) => {
                const isSelected = selectedCategory === item.key;
                return (
                  <button
                    key={item.key}
                    onClick={() => onCategorySelect?.(isSelected ? '' : item.key)}
                    className={
                      isSelected
                        ? 'w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-primary text-white shadow-md cursor-pointer'
                        : 'w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/5 transition-colors cursor-pointer text-left'
                    }
                    type="button"
                  >
                    <span className={isSelected ? 'material-symbols-outlined text-lg' : 'material-symbols-outlined text-lg text-slate-500'}>{item.icon}</span>
                    <span className="text-sm font-medium">{item.key}</span>
                  </button>
                );
              })}
          </div>

          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Price Range</p>
            <div className="px-2">
              <input type="range" min={0} max={maxPriceLimit} value={maxPrice} onChange={(e) => onPriceChange?.(Number(e.target.value))} className="w-full accent-[#6b4cf6]" />
              <div className="flex justify-between mt-4">
                <span className="text-sm font-semibold text-slate-600">₹0</span>
                <span className="text-sm font-semibold text-primary">₹{maxPrice}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Customer Rating</p>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input checked={rating === 4} onChange={() => onRatingChange?.(rating === 4 ? 0 : 4)} className="rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                <div className="flex text-amber-400">
                  <span className="material-symbols-outlined text-sm fill-current">star</span>
                  <span className="material-symbols-outlined text-sm fill-current">star</span>
                  <span className="material-symbols-outlined text-sm fill-current">star</span>
                  <span className="material-symbols-outlined text-sm fill-current">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                </div>
                <span className="text-sm text-slate-600">4+ stars</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input checked={rating === 3} onChange={() => onRatingChange?.(rating === 3 ? 0 : 3)} className="rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                <div className="flex text-amber-400">
                  <span className="material-symbols-outlined text-sm fill-current">star</span>
                  <span className="material-symbols-outlined text-sm fill-current">star</span>
                  <span className="material-symbols-outlined text-sm fill-current">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                  <span className="material-symbols-outlined text-sm">star</span>
                </div>
                <span className="text-sm text-slate-600">3+ stars</span>
              </label>
            </div>
          </div>

          <button onClick={onClear} className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20" type="button">
            Clear all filters
          </button>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
