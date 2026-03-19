import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './navbar';

const formatMoney = (value) => {
  const num = Number(value || 0);
  return `₹${num.toFixed(2)}`;
};

const OrderDetailsCard = ({ orderNumber, etaLabel, etaTime, deliveryAddress, deliveryMethod, orderStatus }) => (
  <div className="rounded-2xl border border-[#e6eaf2] bg-white p-6">
    <h3 className="flex items-center gap-2 text-[34px] leading-none font-bold text-[#1a2333]">
      <span className="material-symbols-outlined text-[#5f49f3]" style={{ fontSize: '16px' }}>info</span>
      Order Details
    </h3>

    <div className="mt-5 space-y-4 text-sm">
      <div className="flex items-center justify-between border-b border-[#eef1f7] pb-3">
        <span className="text-[#7b879d]">Order Number</span>
        <span className="font-semibold text-[#1a2333]">{orderNumber}</span>
      </div>

      <div className="flex items-center justify-between border-b border-[#eef1f7] pb-3">
        <span className="text-[#7b879d]">Estimated Delivery</span>
        <div className="text-right">
          <p className="font-semibold text-[#1a2333]">{etaLabel}</p>
          <p className="text-xs font-semibold text-[#5f49f3]">{etaTime}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-[#eef1f7] pb-3">
        <span className="text-[#7b879d]">Status</span>
        <span className="font-semibold text-[#1a2333]">{orderStatus}</span>
      </div>

      <div className="flex items-center justify-between border-b border-[#eef1f7] pb-3">
        <span className="text-[#7b879d]">Mode</span>
        <span className="font-semibold text-[#1a2333]">{deliveryMethod === 'pickup' ? 'Store Pickup' : 'Home Delivery'}</span>
      </div>

      <div>
        <p className="text-[#7b879d]">Delivery Address</p>
        <p className="mt-1 text-[#1a2333] font-medium leading-6">{deliveryAddress}</p>
      </div>
    </div>

    <div className="mt-4 h-[122px] rounded-xl bg-[#e6e8ee] overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.8),rgba(180,185,196,0.5))]" />
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #cfd5e1 0px, #cfd5e1 2px, transparent 2px, transparent 12px)' }} />
      <div className="absolute inset-0 grid place-items-center text-[#5f49f3]">
        <span className="material-symbols-outlined" style={{ fontSize: '34px' }}>location_on</span>
      </div>
    </div>
  </div>
);

const OrderSummaryCard = ({ subtotal, deliveryFee, total }) => (
  <div className="rounded-2xl border border-[#e6eaf2] bg-white p-6">
    <h3 className="flex items-center gap-2 text-[34px] leading-none font-bold text-[#1a2333]">
      <span className="material-symbols-outlined text-[#5f49f3]" style={{ fontSize: '16px' }}>receipt_long</span>
      Order Summary
    </h3>

    <div className="mt-5 rounded-xl bg-[#f8f9fe] border border-[#eef1f7] px-4 py-3 text-sm text-[#1a2333]">
      Your order is confirmed. You can use Track My Order for map directions.
    </div>

    <div className="mt-5 pt-4 border-t border-[#eef1f7] space-y-2 text-sm">
      <div className="flex items-center justify-between text-[#7b879d]"><span>Subtotal</span><span>{formatMoney(subtotal)}</span></div>
      <div className="flex items-center justify-between text-[#7b879d]"><span>Delivery Fee</span><span className="text-[#22c55e] font-semibold">{deliveryFee > 0 ? formatMoney(deliveryFee) : 'FREE'}</span></div>
    </div>

    <div className="mt-3 flex items-center justify-between">
      <span className="text-[32px] leading-none font-bold text-[#1a2333]">Total</span>
      <span className="text-[32px] leading-none font-bold text-[#5f49f3]">{formatMoney(total)}</span>
    </div>
  </div>
);

const Footer = () => (
  <footer className="mt-20 bg-[#050714] text-[#8591af] px-4 md:px-10 pt-12 pb-6">
    <div className="mx-auto max-w-[1200px]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#1a1e35]">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="text-lg">🛍️</span>
            <span className="text-2xl font-semibold">LocalKart</span>
          </div>
          <p className="mt-4 text-sm max-w-[250px]">Fresh groceries from your local market, delivered to your doorstep in minutes.</p>
          <div className="mt-5 flex gap-3">
            {['public', 'alternate_email', 'share'].map((icon) => (
              <button key={icon} type="button" className="w-8 h-8 rounded-full bg-[#15203a] text-[#9aa8ca] grid place-items-center">
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>{icon}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white text-2xl font-semibold">Company</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>About Us</li>
            <li>Careers</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-2xl font-semibold">Support</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>Help Center</li>
            <li>Contact Support</li>
            <li>Refund Policy</li>
            <li>Delivery Areas</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-2xl font-semibold">Stay Updated</h4>
          <p className="mt-4 text-sm">Subscribe to get deals and fresh stock alerts.</p>
          <div className="mt-4 flex h-10 rounded-lg overflow-hidden bg-[#16213a] border border-[#24304d]">
            <input className="w-full bg-transparent px-3 text-sm text-white outline-none" placeholder="Email Address" />
            <button type="button" className="px-4 bg-[#5f49f3] text-white font-semibold">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="pt-4 text-xs flex items-center justify-between">
        <p>© 2024 LocalKart Marketplace. All rights reserved.</p>
        <div className="flex items-center gap-2"><span>◾</span><span>◾</span><span>◾</span></div>
      </div>
    </div>
  </footer>
);

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const lastOrder = React.useMemo(() => {
    try {
      const raw = localStorage.getItem('localkart:lastOrder');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const orderNumber = lastOrder?.orderId ? `#LK-${lastOrder.orderId}` : '#LK-000001';
  const createdDate = lastOrder?.createdAt ? new Date(lastOrder.createdAt) : new Date();
  const etaLabel = lastOrder?.deliveryMethod === 'pickup' ? 'Today' : createdDate.toLocaleDateString();
  const etaTime = lastOrder?.deliveryMethod === 'pickup' ? 'Ready in 15-20 mins' : '30-45 mins';
  const orderStatus = String(lastOrder?.status || 'PENDING').replaceAll('_', ' ');
  const total = Number(lastOrder?.totalAmount || 0);
  const deliveryFee = lastOrder?.deliveryMethod === 'pickup' ? 0 : 40;
  const subtotal = Math.max(0, total - deliveryFee);
  const pickupLabel = lastOrder?.sellerShop?.name || 'Store Pickup Location';

  const deliveryAddress = lastOrder?.deliveryMethod === 'pickup'
    ? [
        pickupLabel,
        lastOrder?.sellerShop?.address,
        lastOrder?.sellerShop?.city,
        lastOrder?.sellerShop?.state,
        lastOrder?.sellerShop?.pincode,
      ].filter(Boolean).join(', ')
    : [
        lastOrder?.address?.street,
        lastOrder?.address?.city,
        lastOrder?.address?.state,
        lastOrder?.address?.pincode,
      ].filter(Boolean).join(', ') || 'Your saved address';

  const handleTrackOrder = () => {
    if (lastOrder?.orderId) {
      navigate(`/track-order/${lastOrder.orderId}`);
      return;
    }

    if (lastOrder?.deliveryMethod === 'pickup') {
      const shopLat = Number(lastOrder?.sellerShop?.latitude);
      const shopLng = Number(lastOrder?.sellerShop?.longitude);
      const hasShopCoords = Number.isFinite(shopLat) && Number.isFinite(shopLng);
      const destination = hasShopCoords ? `${shopLat},${shopLng}` : encodeURIComponent(deliveryAddress || pickupLabel);
      const mapUrl = `https://www.google.com/maps/search/?api=1&query=${destination}`;
      window.open(mapUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const lat = Number(lastOrder?.address?.latitude);
    const lng = Number(lastOrder?.address?.longitude);
    const hasCoords = Number.isFinite(lat) && Number.isFinite(lng);

    const destination = hasCoords ? `${lat},${lng}` : encodeURIComponent(deliveryAddress);
    const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
    window.open(mapUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8]">
      <Navbar />

      <main className="mx-auto max-w-[1200px] px-4 py-10">
        <div className="mx-auto max-w-[800px] text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#e8e2ff] grid place-items-center text-[#5f49f3]">
            <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>check_circle</span>
          </div>
          <h1 className="mt-5 text-[56px] leading-none font-bold text-[#111827]">Thank You for Your Order!</h1>
          <p className="mt-3 text-[24px] text-[#6b7a94]">Your groceries are being prepared and will be with you shortly.</p>
        </div>

        <div className="mx-auto mt-9 max-w-[1040px] grid grid-cols-1 md:grid-cols-2 gap-6">
          <OrderDetailsCard
            orderNumber={orderNumber}
            etaLabel={etaLabel}
            etaTime={etaTime}
            deliveryAddress={deliveryAddress}
            deliveryMethod={lastOrder?.deliveryMethod || 'delivery'}
            orderStatus={orderStatus}
          />
          <OrderSummaryCard subtotal={subtotal} deliveryFee={deliveryFee} total={total} />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={handleTrackOrder} type="button" className="h-12 px-8 rounded-xl bg-gradient-to-r from-[#5f49f3] to-[#6d56f8] text-white font-semibold shadow-[0_8px_20px_rgba(95,73,243,0.35)] inline-flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ fontSize: '17px' }}>map</span>
            Track My Order
          </button>
          <Link to="/products" className="h-12 px-8 rounded-xl border border-[#cfd5e3] text-[#5f49f3] font-semibold inline-flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ fontSize: '17px' }}>shopping_bag</span>
            Continue Shopping
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
