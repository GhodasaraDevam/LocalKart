import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './navbar';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import SiteFooter from './SiteFooter';
import { useProductsContext } from '../context/ProductContext';
import { useAuth } from '../context/authContext';
import { useToast } from '../context/ToastContext';
import { buildAssetUrl } from './helper';
import FloatingQuickActions from './ui/FloatingQuickActions';
import DemoModeBanner from './ui/DemoModeBanner';

const recommendations = [
  {
    keyword: 'strawber',
    name: 'Strawberries',
    price: '₹99',
    image:
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=160&q=80',
  },
  {
    keyword: 'egg',
    name: 'Free Range Eggs',
    price: '₹120',
    image:
      'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=160&q=80',
  },
  {
    keyword: 'banana',
    name: 'Bananas (Bundle)',
    price: '₹65',
    image:
      'https://images.unsplash.com/photo-1574226516831-e1dff420e37f?auto=format&fit=crop&w=160&q=80',
  },
  {
    keyword: 'carrot',
    name: 'Baby Carrots',
    price: '₹80',
    image:
      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=160&q=80',
  },
];


const CartItemCard = ({ item, onIncrement, onDecrement, onRemove, updating }) => (
  <motion.div layout className="rounded-2xl border border-[#e7ebf2] bg-white px-5 py-4 flex items-center justify-between hover-lift card-shimmer">
    <div className="flex items-center gap-4">
      <img src={item.image} alt={item.name} className="h-[76px] w-[76px] md:h-[112px] md:w-[112px] rounded-xl object-cover" />
      <div>
        <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] ${item.tagColor}`}>{item.tag}</span>
        <h3 className="mt-1 text-xl md:text-[30px] font-semibold text-[#141a28] leading-none">{item.name}</h3>
        <p className="mt-1 text-sm md:text-[18px] text-[#70809a]">{item.subtitle}</p>

        <div className="mt-3 inline-flex items-center rounded-lg bg-[#f3f5fa] border border-[#edf0f7] overflow-hidden">
          <button onClick={onDecrement} type="button" className="h-8 w-8 text-[#111827] cursor-pointer disabled:opacity-50" disabled={updating}>−</button>
          <span className="h-8 w-8 grid place-items-center text-sm font-semibold text-[#111827]">{item.qty}</span>
          <button onClick={onIncrement} type="button" className="h-8 w-8 text-[#111827] cursor-pointer disabled:opacity-50" disabled={updating}>+</button>
        </div>
      </div>
    </div>

    <div className="self-stretch flex flex-col justify-between items-end py-1">
      <p className="text-2xl md:text-[32px] leading-none font-bold text-[#5f49f3]">{item.price}</p>
      <button onClick={onRemove} type="button" className="flex items-center gap-1 text-sm md:text-base text-[#ff3b30] cursor-pointer disabled:opacity-50" disabled={updating}>
        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>delete</span>
        Remove
      </button>
    </div>
  </motion.div>
);

const RecommendationCard = ({ item, onAdd, disabled = false }) => (
  <div className="rounded-2xl border border-[#e6eaf3] bg-white p-3 text-center shadow-sm hover:shadow-md transition-all hover-lift card-shimmer">
    <img src={item.image} alt={item.name} className="mx-auto h-[72px] w-[72px] rounded-full object-cover" />
    <p className="mt-3 text-sm font-semibold text-[#111827] leading-tight min-h-[32px]">{item.name}</p>
    <p className="mt-1 text-base md:text-xl font-bold text-[#5f49f3]">{item.price}</p>
    <button onClick={onAdd} type="button" disabled={disabled} className="mt-2 h-8 w-full rounded-lg bg-[#f1edff] text-[#5f49f3] text-sm font-semibold cursor-pointer inline-flex items-center justify-center gap-1 disabled:opacity-60 disabled:cursor-not-allowed">
      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>add</span>
      {disabled ? 'Adding...' : 'Add'}
    </button>
  </div>
);

export default function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const { products } = useProductsContext();
  const { items, totalAmount, totalItems, updateItemQuantity, removeItem, addItem, loading } = useCart();
  const [couponCode, setCouponCode] = React.useState('FRESH20');
  const [discountPercent, setDiscountPercent] = React.useState(0);
  const [updatingItemId, setUpdatingItemId] = React.useState(null);
  const [addingRecommendation, setAddingRecommendation] = React.useState('');

  const deliveryFee = totalAmount > 0 ? 2.5 : 0;
  const taxAmount = totalAmount * 0.08;
  const discountAmount = totalAmount * (discountPercent / 100);
  const finalTotal = Math.max(0, totalAmount + deliveryFee + taxAmount - discountAmount);

  const cartItems = items.map((item) => ({
    id: item.id,
    productId: item.productId,
    tag: (item.product?.category?.name || 'PANTRY').toUpperCase(),
    tagColor: 'text-[#6366f1] bg-[#eef0ff]',
    name: item.name,
    subtitle: `${item.quantity} unit${item.quantity > 1 ? 's' : ''} • ${item.product?.shop?.name || 'Local Seller'}`,
    price: `₹${Number(item.subtotal || 0).toFixed(2)}`,
    qty: item.quantity,
    image: item.image
      ? item.image.startsWith('http')
        ? item.image
            : buildAssetUrl(item.image)
      : 'https://placehold.co/180x180/e2e8f0/64748b?text=Item',
  }));

  const handleApplyCoupon = () => {
    const normalized = couponCode.trim().toUpperCase();
    if (normalized === 'FRESH20') {
      setDiscountPercent(20);
      toast.success('Coupon FRESH20 applied');
      return;
    }
    if (normalized === 'LOCAL10') {
      setDiscountPercent(10);
      toast.success('Coupon LOCAL10 applied');
      return;
    }
    setDiscountPercent(0);
    toast.info('Invalid coupon code');
  };

  const handleUpdateQuantity = async (productId, nextQty, itemId) => {
    try {
      setUpdatingItemId(itemId);
      await updateItemQuantity(productId, nextQty);
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Failed to update item quantity');
    } finally {
      setUpdatingItemId(null);
    }
  };

  const handleRemoveItem = async (productId, itemId) => {
    try {
      setUpdatingItemId(itemId);
      await removeItem(productId);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Failed to remove item');
    } finally {
      setUpdatingItemId(null);
    }
  };

  const handleAddRecommendation = async (recommendation) => {
    if (!user) {
      toast.info('Please login to add items to cart');
      navigate('/login');
      return;
    }

    const keyword = String(recommendation.keyword || '').toLowerCase();
    const matchedProduct = (products || []).find((product) => {
      const haystack = `${product.name || ''} ${product?.category?.name || ''}`.toLowerCase();
      return keyword ? haystack.includes(keyword) : false;
    }) || (products || [])[0];

    if (!matchedProduct?.id) {
      toast.error('No products available to add right now');
      return;
    }

    try {
      setAddingRecommendation(recommendation.name);
      await addItem(matchedProduct.id, 1);
      toast.success(`${recommendation.name} added to cart`);
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Failed to add recommended item');
    } finally {
      setAddingRecommendation('');
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 md:px-8 py-10">
        <DemoModeBanner />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-[52px] font-bold text-[#121827] leading-none">Your Shopping Cart</h1>
            <p className="mt-2 text-base md:text-xl text-[#7b879d]">You have {totalItems} items in your basket</p>
          </div>
          <Link to="/products" className="mt-4 inline-flex items-center gap-2 text-[#4f46e5] text-sm md:text-lg font-semibold">
            <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>arrow_back</span>
            Continue Shopping
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
          <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {loading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="rounded-2xl border border-[#e7ebf2] bg-white px-5 py-4">
                    <div className="h-6 w-1/3 rounded bg-slate-200 animate-pulse" />
                    <div className="mt-3 h-4 w-1/2 rounded bg-slate-100 animate-pulse" />
                    <div className="mt-4 h-10 w-24 rounded bg-slate-100 animate-pulse" />
                  </div>
                ))}
              </div>
            ) : cartItems.length === 0 ? (
              <div className="rounded-2xl border border-[#e7ebf2] bg-white p-8 text-center card-shimmer">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#f1edff] text-[#5f49f3] grid place-items-center">
                  <span className="material-symbols-outlined">shopping_cart</span>
                </div>
                <p className="mt-3 text-slate-500 font-medium">Your cart is empty.</p>
                <button onClick={() => navigate('/products')} type="button" className="mt-4 h-10 px-5 rounded-lg bg-[#5f49f3] text-white text-sm font-semibold btn-glow hover-lift">Start Shopping</button>
              </div>
            ) : (
              cartItems.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onIncrement={() => handleUpdateQuantity(item.productId, item.qty + 1, item.id)}
                  onDecrement={() => handleUpdateQuantity(item.productId, Math.max(1, item.qty - 1), item.id)}
                  onRemove={() => handleRemoveItem(item.productId, item.id)}
                  updating={updatingItemId === item.id}
                />
              ))
            )}

            <div className="pt-2">
              <h2 className="text-2xl md:text-3xl font-bold text-[#141a28]">Frequently Bought Together</h2>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {recommendations.map((item) => (
                  <RecommendationCard
                    key={item.name}
                    item={item}
                    onAdd={() => handleAddRecommendation(item)}
                    disabled={addingRecommendation === item.name}
                  />
                ))}
              </div>
            </div>
          </motion.section>

          <motion.aside initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <div className="rounded-2xl border border-[#e7ebf2] bg-white p-6 sticky top-24 card-shimmer">
              <h3 className="text-3xl font-bold text-[#141a28] leading-none">Order Summary</h3>

              <div className="mt-6 space-y-3 text-lg md:text-2xl">
                <div className="flex items-center justify-between text-[#6b7280]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#111827]">₹{totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-[#6b7280]">
                  <span className="inline-flex items-center gap-1">Delivery Fee <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>info</span></span>
                  <span className="font-semibold text-[#111827]">₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-[#6b7280]">
                  <span>Estimated Taxes</span>
                  <span className="font-semibold text-[#111827]">₹{taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-[#6b7280]">
                  <span>Coupon Discount</span>
                  <span className="font-semibold text-[#16a34a]">-₹{discountAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#eceef4] flex items-center justify-between">
                <span className="text-3xl md:text-[38px] font-semibold text-[#111827] leading-none">Total</span>
                <span className="text-3xl md:text-[40px] font-bold text-[#5f49f3] leading-none">₹{finalTotal.toFixed(2)}</span>
              </div>

              <p className="mt-6 text-[14px] tracking-[0.08em] font-semibold text-[#8b95a8]">COUPON CODE</p>
              <div className="mt-2 flex items-center gap-2">
                <input value={couponCode} onChange={(e) => setCouponCode(e.target.value)} className="h-11 flex-1 rounded-xl bg-[#f3f5fa] border border-[#eceef4] px-3 text-sm text-[#64748b] outline-none" defaultValue="FRESH20" />
                <button onClick={handleApplyCoupon} type="button" className="h-11 px-4 rounded-xl bg-[#ff8a2f] text-white text-sm font-semibold">Apply</button>
              </div>

              <button onClick={() => navigate('/checkout')} type="button" className="mt-5 h-12 w-full rounded-xl bg-gradient-to-r from-[#5f49f3] to-[#6c4df6] text-white text-lg font-semibold shadow-[0_8px_20px_rgba(96,73,243,0.35)] btn-glow hover-lift">
                Proceed to Checkout →
              </button>

              <div className="mt-6 flex items-center justify-center gap-4 text-[#8b95a8]">
                <span className="material-symbols-outlined" style={{ fontSize: '21px' }}>credit_card</span>
                <span className="material-symbols-outlined" style={{ fontSize: '21px' }}>account_balance_wallet</span>
                <span className="material-symbols-outlined" style={{ fontSize: '21px' }}>shield_lock</span>
              </div>
            </div>

            {/* Free-delivery upsell removed as requested */}
          </motion.aside>
        </div>
      </main>

      <FloatingQuickActions />
      <SiteFooter />
    </div>
  );
}