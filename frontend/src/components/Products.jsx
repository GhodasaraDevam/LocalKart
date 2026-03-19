import React, { useEffect, useMemo, useState } from 'react';
import Navbar from './navbar';
import FilterSidebar from './shopGroceries/FilterSidebar';
import ProductGrid from './shopGroceries/ProductGrid';
import Footer from './shopGroceries/Footer';
import { useProductsContext } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/authContext';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFavorites } from '../context/FavoriteContext';
import { useToast } from '../context/ToastContext';
import { buildAssetUrl } from './helper';
import FloatingQuickActions from './ui/FloatingQuickActions';
import DemoModeBanner from './ui/DemoModeBanner';

const Products = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const toast = useToast();
  const { products, loading } = useProductsContext();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite, favoriteIds } = useFavorites();

  const [categorySearch, setCategorySearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState(500);
  const [rating, setRating] = useState(0);
  const [sortBy, setSortBy] = useState('Popularity');
  const [addingProductId, setAddingProductId] = useState(null);

  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const searchTerm = (searchParams.get('search') || '').trim().toLowerCase();
  const cityTerm = (searchParams.get('city') || '').trim().toLowerCase();
  const categoryQuery = (searchParams.get('category') || '').trim();
  const onlyFavorites = searchParams.get('favorites') === '1';

  const mappedProducts = useMemo(
    () =>
      (products || []).map((product) => ({
        ...product,
        id: product.id,
        title: product.name,
        image: product.imageUrl
          ? product.imageUrl.startsWith('http')
            ? product.imageUrl
            : buildAssetUrl(product.imageUrl)
          : 'https://placehold.co/600x600/e2e8f0/64748b?text=Product',
        category: product.category?.name || 'Pantry',
        categoryId: product.categoryId || product.category?.id || null,
        rating: Number((3.8 + ((product.id || 1) % 12) / 10).toFixed(1)),
        shop: product.shop?.name || 'Local Seller',
        city: product.shop?.city || '',
        price: Number(product.price || 0),
        oldPrice: Number(product.price || 0) * 1.2,
        badge: ((product.id || 1) % 5 === 0 ? 'NEW' : `${10 + ((product.id || 1) % 3) * 5}% OFF`),
      })),
    [products]
  );

  const categories = useMemo(() => {
    const fromProducts = [...new Set(mappedProducts.map((item) => item.category).filter(Boolean))];
    return fromProducts.sort((a, b) => String(a).localeCompare(String(b)));
  }, [mappedProducts]);

  const maxAvailablePrice = useMemo(() => {
    const maxValue = mappedProducts.reduce((max, item) => Math.max(max, Number(item.price) || 0), 0);
    if (!maxValue) return 500;
    return Math.ceil(maxValue / 50) * 50;
  }, [mappedProducts]);

  useEffect(() => {
    setMaxPrice((prev) => Math.min(Math.max(prev, 0), maxAvailablePrice));
  }, [maxAvailablePrice]);

  useEffect(() => {
    if (categoryQuery) {
      setSelectedCategory(categoryQuery);
      return;
    }

    if (!categoryId) {
      setSelectedCategory('');
    }
  }, [categoryQuery, categoryId]);

  const filteredProducts = useMemo(() => {
    let list = [...mappedProducts];

    const routeCategoryId = Number(categoryId);
    if (Number.isFinite(routeCategoryId) && routeCategoryId > 0) {
      list = list.filter((item) => Number(item.categoryId) === routeCategoryId);
    }

    if (categoryQuery) {
      const normalizedCategory = categoryQuery.toLowerCase();
      list = list.filter((item) => String(item.category || '').toLowerCase().includes(normalizedCategory));
    }

    if (selectedCategory) {
      list = list.filter((item) => item.category === selectedCategory);
    }

    const quickFilter = String(categorySearch || '').trim().toLowerCase();
    if (quickFilter) {
      list = list.filter((item) => {
        const title = String(item.title || '').toLowerCase();
        const category = String(item.category || '').toLowerCase();
        const shop = String(item.shop || '').toLowerCase();
        return title.includes(quickFilter) || category.includes(quickFilter) || shop.includes(quickFilter);
      });
    }

    if (searchTerm) {
      list = list.filter((item) => {
        const title = String(item.title || '').toLowerCase();
        const category = String(item.category || '').toLowerCase();
        const shop = String(item.shop || '').toLowerCase();
        return title.includes(searchTerm) || category.includes(searchTerm) || shop.includes(searchTerm);
      });
    }

    if (cityTerm) {
      list = list.filter((item) => String(item.city || '').toLowerCase().includes(cityTerm));
    }

    list = list.filter((item) => Number(item.price) <= maxPrice);

    if (rating) {
      list = list.filter((item) => Number(item.rating) >= rating);
    }

    if (sortBy === 'Price: Low to High') {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'Price: High to Low') {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === 'Newest First') {
      list.sort((a, b) => (b.id || 0) - (a.id || 0));
    } else {
      list.sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    if (onlyFavorites) {
      list = list.filter((item) => favoriteIds.includes(Number(item.id)));
    }

    return list;
  }, [mappedProducts, maxPrice, rating, selectedCategory, sortBy, searchTerm, cityTerm, onlyFavorites, favoriteIds, categorySearch, categoryId, categoryQuery]);

  const handleAddToCart = async (product) => {
    if (!user) {
      toast.info('Please login to add items to cart');
      navigate('/login');
      return;
    }
    try {
      setAddingProductId(product.id);
      await addItem(product.id, 1);
      toast.success('Item added to cart');
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Unable to add item to cart right now');
    } finally {
      setAddingProductId(null);
    }
  };

  const clearFilters = () => {
    setCategorySearch('');
    setSelectedCategory('');
    setMaxPrice(maxAvailablePrice);
    setRating(0);
    setSortBy('Popularity');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light text-slate-900 font-display transition-colors duration-300">
      <Navbar />
      <main className="max-w-7xl mx-auto w-full px-4 md:px-6 py-8">
        <DemoModeBanner />
        <div className="flex gap-8">
          <FilterSidebar
          categories={categories}
          categorySearch={categorySearch}
          selectedCategory={selectedCategory}
          maxPrice={maxPrice}
          maxPriceLimit={maxAvailablePrice}
          rating={rating}
          onCategorySearch={setCategorySearch}
          onCategorySelect={setSelectedCategory}
          onPriceChange={setMaxPrice}
          onRatingChange={setRating}
          onClear={clearFilters}
        />
          {loading ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <motion.div
                  key={index}
                  className="h-80 rounded-2xl bg-slate-200/70"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.1 }}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex-1">
              <ProductGrid
                products={filteredProducts}
                sortBy={sortBy}
                onSortChange={setSortBy}
                onAddToCart={handleAddToCart}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                addingProductId={addingProductId}
              />
              {filteredProducts.length === 0 && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-500 card-shimmer">
                  {onlyFavorites
                    ? 'No favorite items yet. Tap heart on products to add them here.'
                    : 'No products found matching your current filters. Try clearing filters.'}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </main>
      <FloatingQuickActions />
      <Footer />
    </div>
  );
};

export default Products;
