import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './navbar';
import { addressService } from '../services/addressService';
import { orderService } from '../services/orderService';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { motion } from 'framer-motion';
import FloatingQuickActions from './ui/FloatingQuickActions';
import DemoModeBanner from './ui/DemoModeBanner';

const sectionCard = 'rounded-2xl border border-[#e4e8f0] bg-white p-6';


const AddressSection = ({ addresses, selectedAddressId, onSelectAddress, onAddAddress, loading }) => (
  <section className={`${sectionCard} card-shimmer`}>
    <div className="flex items-center gap-3">
      <span className="w-8 h-8 rounded-full bg-[#5f49f3] text-white text-sm font-semibold grid place-items-center">1</span>
      <h2 className="text-[30px] leading-none font-bold text-[#1a2333]">Delivery Address</h2>
    </div>

    {loading ? (
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div key={idx} className="h-[130px] rounded-xl border border-[#e4e8f0] bg-gradient-to-r from-[#f3f5fa] via-[#eef1f8] to-[#f3f5fa] animate-pulse" />
        ))}
      </div>
    ) : addresses.length === 0 ? (
      <div className="mt-5 rounded-xl border border-dashed border-[#d6dce8] bg-[#fafbff] p-4 text-sm text-[#64748b]">
        No saved addresses found. Add one to continue checkout.
      </div>
    ) : (
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
        {addresses.map((address) => {
          const isSelected = selectedAddressId === address.id;
          return (
            <button key={address.id} onClick={() => onSelectAddress(address.id)} type="button" className={isSelected ? 'text-left h-[130px] rounded-xl border-2 border-[#5f49f3] bg-[#f7f5ff] px-4 py-3 relative hover-lift' : 'text-left h-[130px] rounded-xl border border-[#e4e8f0] bg-white px-4 py-3 relative hover-lift'}>
              <p className="text-[22px] leading-none font-semibold text-[#1a2333]">Address</p>
              <p className="mt-2 text-[15px] leading-5 text-[#7b879d]">{address.street}<br />{address.city}, {address.state} {address.pincode}</p>
              {isSelected && (
                <p className="mt-3 inline-flex items-center gap-1 text-[#5f49f3] text-[12px] font-bold tracking-[0.08em]">
                  <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>verified</span>
                  SELECTED
                </p>
              )}
              <span className={isSelected ? 'absolute top-3 right-3 w-4 h-4 rounded-full border-2 border-[#5f49f3]' : 'absolute top-3 right-3 w-4 h-4 rounded-full border border-[#9aa6bd]'} />
            </button>
          );
        })}
      </div>
    )}

    <button onClick={onAddAddress} type="button" className="mt-3 h-[82px] w-full md:w-[220px] rounded-xl border border-dashed border-[#d6dce8] text-[#6c778f] text-sm font-semibold inline-flex items-center justify-center gap-2">
      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>add_circle</span>
      Add New Address
    </button>
  </section>
);

const DeliveryMethodSection = ({ deliveryMethod, onChangeDeliveryMethod }) => (
  <section className={sectionCard}>
    <div className="flex items-center gap-3">
      <span className="w-8 h-8 rounded-full bg-[#d7dde8] text-[#445066] text-sm font-semibold grid place-items-center">2</span>
      <h2 className="text-[30px] leading-none font-bold text-[#1a2333]">Delivery Method</h2>
    </div>

    <div className="mt-5 space-y-3">
      <button onClick={() => onChangeDeliveryMethod('delivery')} type="button" className={deliveryMethod === 'delivery' ? 'w-full h-[92px] rounded-xl border-2 border-[#5f49f3] bg-[#f7f5ff] px-4 flex items-center justify-between' : 'w-full h-[92px] rounded-xl border border-[#e4e8f0] bg-white px-4 flex items-center justify-between'}>
        <div className="flex items-center gap-3 text-left">
          <span className="w-9 h-9 rounded-lg bg-[#ebe6ff] text-[#5f49f3] grid place-items-center">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>local_shipping</span>
          </span>
          <div>
            <p className="text-[22px] leading-none font-semibold text-[#1a2333]">Standard Local Delivery</p>
            <p className="mt-1 text-sm text-[#7b879d]">Delivered within 45-60 mins</p>
            <p className="mt-1 text-[30px] leading-none font-bold text-[#5f49f3]">₹40</p>
          </div>
        </div>
        <span className={deliveryMethod === 'delivery' ? 'w-4 h-4 rounded-full border-2 border-[#5f49f3]' : 'w-4 h-4 rounded-full border border-[#9aa6bd]'} />
      </button>

      <button onClick={() => onChangeDeliveryMethod('pickup')} type="button" className={deliveryMethod === 'pickup' ? 'w-full h-[92px] rounded-xl border-2 border-[#5f49f3] bg-[#f7f5ff] px-4 flex items-center justify-between' : 'w-full h-[92px] rounded-xl border border-[#e4e8f0] bg-white px-4 flex items-center justify-between'}>
        <div className="flex items-center gap-3 text-left">
          <span className="w-9 h-9 rounded-lg bg-[#fff0e6] text-[#fb923c] grid place-items-center">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>store</span>
          </span>
          <div>
            <p className="text-[22px] leading-none font-semibold text-[#1a2333]">Store Pickup</p>
            <p className="mt-1 text-sm text-[#7b879d]">Ready in 15 mins</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-[#ff7a18] tracking-[0.08em]">FREE</span>
          <span className={deliveryMethod === 'pickup' ? 'w-4 h-4 rounded-full border-2 border-[#5f49f3]' : 'w-4 h-4 rounded-full border border-[#9aa6bd]'} />
        </div>
      </button>
    </div>
  </section>
);

const AddressForm = ({ value, onChange, onSubmit, onCancel, onUseCurrentLocation, onOpenMapPin, submitting, locating }) => (
  <div className="mt-3 rounded-xl border border-dashed border-[#d6dce8] p-4 bg-[#fafbff]">
    <div className="mb-3 flex items-center justify-between gap-2">
      <p className="text-sm font-semibold text-[#1a2333]">Add New Address</p>
      <div className="flex items-center gap-2">
        <button disabled={submitting || locating} onClick={onOpenMapPin} type="button" className="h-9 px-3 rounded-lg border border-[#dbe1ec] text-xs font-semibold text-[#475569] disabled:opacity-60 inline-flex items-center gap-1">
          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>map</span>
          Drop Pin on Map
        </button>
        <button disabled={submitting || locating} onClick={onUseCurrentLocation} type="button" className="h-9 px-3 rounded-lg border border-[#dbe1ec] text-xs font-semibold text-[#475569] disabled:opacity-60 inline-flex items-center gap-1">
          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>my_location</span>
          {locating ? 'Detecting...' : 'Use Current Location'}
        </button>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <input value={value.street} onChange={(e) => onChange('street', e.target.value)} className="h-11 rounded-lg border border-[#dbe1ec] px-3 text-sm outline-none focus:border-[#5f49f3]" placeholder="Street address" />
      <input value={value.city} onChange={(e) => onChange('city', e.target.value)} className="h-11 rounded-lg border border-[#dbe1ec] px-3 text-sm outline-none focus:border-[#5f49f3]" placeholder="City" />
      <input value={value.state} onChange={(e) => onChange('state', e.target.value)} className="h-11 rounded-lg border border-[#dbe1ec] px-3 text-sm outline-none focus:border-[#5f49f3]" placeholder="State" />
      <input value={value.pincode} onChange={(e) => onChange('pincode', e.target.value)} className="h-11 rounded-lg border border-[#dbe1ec] px-3 text-sm outline-none focus:border-[#5f49f3]" placeholder="Pincode" />
      <input value={value.country} onChange={(e) => onChange('country', e.target.value)} className="h-11 rounded-lg border border-[#dbe1ec] px-3 text-sm outline-none focus:border-[#5f49f3] md:col-span-2" placeholder="Country" />
      <input value={value.latitude ?? ''} onChange={(e) => onChange('latitude', e.target.value)} type="number" step="any" className="h-11 rounded-lg border border-[#dbe1ec] px-3 text-sm outline-none focus:border-[#5f49f3]" placeholder="Latitude (optional)" />
      <input value={value.longitude ?? ''} onChange={(e) => onChange('longitude', e.target.value)} type="number" step="any" className="h-11 rounded-lg border border-[#dbe1ec] px-3 text-sm outline-none focus:border-[#5f49f3]" placeholder="Longitude (optional)" />
    </div>
    <p className="mt-2 text-xs text-[#64748b]">Tip: If location detect fails, use “Drop Pin on Map” and paste coordinates manually.</p>
    <div className="mt-3 flex items-center gap-2">
      <button disabled={submitting} onClick={onSubmit} type="button" className="h-10 px-4 rounded-lg bg-[#5f49f3] text-white text-sm font-semibold disabled:opacity-60">{submitting ? 'Saving...' : 'Save Address'}</button>
      <button disabled={submitting} onClick={onCancel} type="button" className="h-10 px-4 rounded-lg border border-[#dbe1ec] text-sm text-[#475569]">Cancel</button>
    </div>
  </div>
);

const PaymentMethodSection = ({ paymentMethod, onChangePaymentMethod }) => (
  <section className={sectionCard}>
    <div className="flex items-center gap-3">
      <span className="w-8 h-8 rounded-full bg-[#d7dde8] text-[#445066] text-sm font-semibold grid place-items-center">3</span>
      <h2 className="text-[30px] leading-none font-bold text-[#1a2333]">Payment Method</h2>
    </div>

    <div className="mt-5 grid grid-cols-2 gap-3">
      <button type="button" className="h-12 rounded-xl border border-[#e4e8f0] bg-white text-[#6b7280] grid place-items-center"><span className="material-symbols-outlined" style={{ fontSize: '16px' }}>credit_card</span></button>
      <button type="button" className="h-12 rounded-xl border border-[#e4e8f0] bg-white text-[#6b7280] grid place-items-center"><span className="material-symbols-outlined" style={{ fontSize: '16px' }}>account_balance_wallet</span></button>
    </div>

    <div className="mt-4 space-y-3">
      <button onClick={() => onChangePaymentMethod('card_1')} type="button" className={paymentMethod === 'card_1' ? 'w-full h-[86px] rounded-xl border-2 border-[#5f49f3] bg-[#f7f5ff] px-4 flex items-center justify-between' : 'w-full h-[86px] rounded-xl border border-[#e4e8f0] bg-white px-4 flex items-center justify-between'}>
        <div className="flex items-center gap-3 text-left">
          <span className="w-10 h-7 rounded-md bg-[#0f172a] text-[#67e8f9] text-[10px] font-bold grid place-items-center">MC</span>
          <div>
            <p className="text-[22px] leading-none font-semibold text-[#1a2333]">Mastercard •••• 5678</p>
            <p className="mt-1 text-xs text-[#7b879d] uppercase tracking-wide">Expires 12/26</p>
          </div>
        </div>
        <span className={paymentMethod === 'card_1' ? 'w-4 h-4 rounded-full border-2 border-[#5f49f3]' : 'w-4 h-4 rounded-full border border-[#9aa6bd]'} />
      </button>

      <button onClick={() => onChangePaymentMethod('card_2')} type="button" className={paymentMethod === 'card_2' ? 'w-full h-[86px] rounded-xl border-2 border-[#5f49f3] bg-[#f7f5ff] px-4 flex items-center justify-between' : 'w-full h-[86px] rounded-xl border border-[#e4e8f0] bg-white px-4 flex items-center justify-between'}>
        <div className="flex items-center gap-3 text-left">
          <span className="w-10 h-7 rounded-md bg-[#f8fafc] text-[#64748b] text-[10px] font-bold grid place-items-center border border-[#e2e8f0]">VISA</span>
          <div>
            <p className="text-[22px] leading-none font-semibold text-[#1a2333]">Visa •••• 1234</p>
            <p className="mt-1 text-xs text-[#7b879d] uppercase tracking-wide">Expires 08/25</p>
          </div>
        </div>
        <span className={paymentMethod === 'card_2' ? 'w-4 h-4 rounded-full border-2 border-[#5f49f3]' : 'w-4 h-4 rounded-full border border-[#9aa6bd]'} />
      </button>
    </div>

    <button type="button" className="mt-3 h-[70px] w-full rounded-xl border border-dashed border-[#d6dce8] text-[#1f2937] text-base font-medium inline-flex items-center justify-center gap-2">
      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>add_card</span>
      Add New Payment Method
    </button>
  </section>
);

const SummarySidebar = ({ subtotal, deliveryMethod, placingOrder, onPlaceOrder }) => {
  const deliveryFee = subtotal > 0 && deliveryMethod === 'delivery' ? 40 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

  return (
  <aside className="rounded-2xl border border-[#e2e6ee] bg-white p-5 shadow-[0_10px_24px_rgba(20,28,45,0.08)] h-fit sticky top-6">
    <h3 className="text-[38px] leading-none font-bold text-[#1a2333]">Order Summary</h3>

    <div className="mt-4 pt-4 border-t border-[#eceff5] space-y-3" />

    <div className="mt-4 pt-4 border-t border-[#eceff5] space-y-2 text-[15px]">
      <div className="flex items-center justify-between text-[#6b7280]"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
      <div className="flex items-center justify-between text-[#6b7280]"><span>Delivery Fee</span><span>₹{deliveryFee.toFixed(2)}</span></div>
      <div className="flex items-center justify-between text-[#6b7280]"><span>Tax (8%)</span><span>₹{tax.toFixed(2)}</span></div>
    </div>

    <div className="mt-3 pt-3 border-t border-[#eceff5] flex items-center justify-between">
      <span className="text-[38px] leading-none font-bold text-[#1a2333]">Total</span>
      <span className="text-[38px] leading-none font-bold text-[#5f49f3]">₹{total.toFixed(2)}</span>
    </div>

    <div className="mt-4 h-10 rounded-xl border border-[#e6ebf4] bg-[#f8f9fc] px-3 flex items-center justify-between gap-2">
      <input className="w-full bg-transparent text-sm text-[#475569] outline-none" placeholder="Promo Code" />
      <button type="button" className="h-6 px-2 rounded-md bg-[#5f49f3] text-white text-[10px] font-bold tracking-[0.08em]">APPLY</button>
    </div>

    <button disabled={placingOrder} onClick={onPlaceOrder} type="button" className="mt-4 h-12 w-full rounded-xl bg-gradient-to-r from-[#5f49f3] to-[#6d56f8] text-white font-semibold text-lg shadow-[0_8px_20px_rgba(95,73,243,0.35)]">{placingOrder ? 'Placing Order...' : 'Place Order'}</button>
    <p className="mt-3 text-center text-[10px] tracking-[0.12em] font-bold text-[#b0bacd]">SECURE SSL CHECKOUT</p>
  </aside>
  );
};

const Footer = () => (
  <footer className="mt-20 bg-[#060814] text-[#8d96b2] px-4 md:px-8 lg:px-10 pt-12 pb-7">
    <div className="mx-auto max-w-[1280px]">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#1a1f36]">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="w-4 h-4 rounded bg-gradient-to-br from-[#6C4DF6] to-[#FF7A18]" />
            <span className="text-2xl font-bold">LocalKart</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed max-w-[250px]">Hyperlocal grocery delivery at your doorstep within minutes. Quality products, sourced locally.</p>
          <div className="mt-5 flex gap-3">
            {['public', 'photo_camera'].map((icon) => (
              <button key={icon} type="button" className="w-8 h-8 rounded-full bg-[#182136] text-[#8da0c5] grid place-items-center">
                <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>{icon}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-2xl">Explore</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>Local Markets</li>
            <li>Bulk Orders</li>
            <li>Gift Cards</li>
            <li>Delivery Partners</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-2xl">Legal</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Cookie Policy</li>
            <li>Return Policy</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-2xl">Subscribe for Deals</h4>
          <p className="mt-4 text-sm max-w-[250px]">Get the freshest deals in your inbox weekly.</p>
          <div className="mt-4 flex h-10 rounded-lg overflow-hidden bg-[#1b2741] border border-[#25314e]">
            <input className="w-full bg-transparent px-3 text-sm text-white outline-none" placeholder="Your email" />
            <button type="button" className="px-4 bg-[#5f49f3] text-white font-semibold">Join</button>
          </div>
        </div>
      </div>

      <div className="pt-4 text-xs flex flex-col md:flex-row items-center justify-between gap-3">
        <p>© 2024 LocalKart Inc. All rights reserved.</p>
        <div className="flex items-center gap-2 text-[#7d88a7]">
          <span>▪</span><span>▪</span><span>▪</span>
        </div>
      </div>
    </div>
  </footer>
);

export default function Checkout() {
  const navigate = useNavigate();
  const toast = useToast();
  const { items, totalAmount, clearCartLocal } = useCart();
  const [addresses, setAddresses] = React.useState([]);
  const [selectedAddressId, setSelectedAddressId] = React.useState(null);
  const [deliveryMethod, setDeliveryMethod] = React.useState('delivery');
  const [paymentMethod, setPaymentMethod] = React.useState('card_1');
  const [placingOrder, setPlacingOrder] = React.useState(false);
  const [showAddressForm, setShowAddressForm] = React.useState(false);
  const [addressesLoading, setAddressesLoading] = React.useState(false);
  const [savingAddress, setSavingAddress] = React.useState(false);
  const [locatingAddress, setLocatingAddress] = React.useState(false);
  const [addressForm, setAddressForm] = React.useState({
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    latitude: null,
    longitude: null,
  });

  const PICKUP_MARKER = '[STORE_PICKUP]';

  React.useEffect(() => {
    const loadAddresses = async () => {
      try {
        setAddressesLoading(true);
        const data = await addressService.getAddresses();
        const list = Array.isArray(data) ? data : [];
        setAddresses(list);
        const pickupAddress = list.find((item) => String(item?.street || '').startsWith(PICKUP_MARKER));
        if (list.length > 0) {
          setSelectedAddressId((pickupAddress ? list.find((item) => item.id !== pickupAddress.id)?.id : list[0])?.id || null);
        }
      } catch {
        setAddresses([]);
      } finally {
        setAddressesLoading(false);
      }
    };
    loadAddresses();
  }, []);

  const handlePlaceOrder = async () => {
    if (!items.length || totalAmount <= 0) {
      toast.info('Your cart is empty. Add items before checkout.');
      navigate('/products');
      return;
    }

    let addressId = selectedAddressId;

    if (deliveryMethod === 'delivery' && !addressId) {
      toast.info('Please select a delivery address.');
      return;
    }

    try {
      setPlacingOrder(true);
      if (deliveryMethod === 'pickup') {
        const existingPickup = addresses.find((item) => String(item?.street || '').startsWith(PICKUP_MARKER));
        if (existingPickup?.id) {
          addressId = existingPickup.id;
        } else {
          const createdPickup = await addressService.addAddress({
            street: `${PICKUP_MARKER} LocalKart Store Pickup`,
            city: 'Local Store',
            state: 'NA',
            pincode: '000000',
            country: 'NA',
          });
          setAddresses((prev) => [...prev, createdPickup]);
          addressId = createdPickup?.id;
        }
      }

      const response = await orderService.createOrder({ addressId, paymentMethod, deliveryMethod });

      const resolvedAddress = addresses.find((item) => Number(item.id) === Number(addressId));
      const lastOrderSnapshot = {
        orderId: response?.order?.id || null,
        totalAmount: Number(response?.order?.totalAmount || totalAmount),
        status: response?.order?.status || 'PENDING',
        createdAt: response?.order?.createdAt || new Date().toISOString(),
        deliveryMethod,
        address: resolvedAddress || null,
        sellerShop: response?.order?.seller?.shop || null,
      };
      localStorage.setItem('localkart:lastOrder', JSON.stringify(lastOrderSnapshot));

      clearCartLocal();
      toast.success('Order placed successfully');
      navigate('/order-confirmation');
    } catch (error) {
      toast.error(error?.response?.data?.error || 'Failed to place order.');
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleSubmitAddress = async () => {
    const latitudeValue = addressForm.latitude === '' || addressForm.latitude === null || addressForm.latitude === undefined
      ? null
      : Number(addressForm.latitude);
    const longitudeValue = addressForm.longitude === '' || addressForm.longitude === null || addressForm.longitude === undefined
      ? null
      : Number(addressForm.longitude);

    const payload = {
      street: addressForm.street.trim(),
      city: addressForm.city.trim(),
      state: addressForm.state.trim(),
      pincode: addressForm.pincode.trim(),
      country: addressForm.country.trim() || 'India',
      latitude: latitudeValue,
      longitude: longitudeValue,
    };

    if (!payload.street || !payload.city || !payload.state || !payload.pincode) {
      toast.info('Please fill all required address fields.');
      return;
    }

    if (payload.latitude !== null && (Number.isNaN(payload.latitude) || payload.latitude < -90 || payload.latitude > 90)) {
      toast.info('Latitude must be between -90 and 90.');
      return;
    }

    if (payload.longitude !== null && (Number.isNaN(payload.longitude) || payload.longitude < -180 || payload.longitude > 180)) {
      toast.info('Longitude must be between -180 and 180.');
      return;
    }

    try {
      setSavingAddress(true);
      const created = await addressService.addAddress(payload);
      const nextAddresses = [...addresses, created];
      setAddresses(nextAddresses);
      setSelectedAddressId(created?.id || nextAddresses[0]?.id || null);
      setShowAddressForm(false);
      setAddressForm({ street: '', city: '', state: '', pincode: '', country: 'India', latitude: null, longitude: null });
      toast.success('Address added');
    } catch {
      toast.error('Failed to add address.');
    } finally {
      setSavingAddress(false);
    }
  };

  const handleUseCurrentLocation = async () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported on this browser.');
      return;
    }

    try {
      setLocatingAddress(true);
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        });
      });

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      let geoData = null;
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 7000);
        const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`, {
          headers: {
            Accept: 'application/json',
          },
          signal: controller.signal,
        }).finally(() => clearTimeout(timeout));
        if (!geoRes.ok) {
          throw new Error(`Reverse geocode failed with status ${geoRes.status}`);
        }
        geoData = await geoRes.json();
      } catch {
        geoData = null;
      }

      const addr = geoData?.address || {};

      setAddressForm((prev) => ({
        ...prev,
        street: geoData?.display_name || prev.street || `Lat ${lat.toFixed(6)}, Lng ${lon.toFixed(6)}`,
        city: addr.city || addr.town || addr.village || prev.city,
        state: addr.state || prev.state,
        pincode: addr.postcode || prev.pincode,
        country: addr.country || prev.country,
        latitude: lat,
        longitude: lon,
      }));
      if (geoData?.display_name) {
        toast.success('Current location detected. Please review and save.');
      } else {
        toast.success('Coordinates detected. Add remaining address fields and save.');
      }
    } catch (error) {
      const code = error?.code;
      if (code === 1) toast.error('Location permission denied. Please allow access or enter manually.');
      else if (code === 2) toast.error('Location unavailable. Try again or enter manually.');
      else if (code === 3) toast.error('Location request timed out. Try again.');
      else toast.error('Unable to fetch current location. Please enter manually.');
    } finally {
      setLocatingAddress(false);
    }
  };

  const handleOpenMapPin = () => {
    const lat = Number(addressForm.latitude);
    const lon = Number(addressForm.longitude);
    const hasCoords = Number.isFinite(lat) && Number.isFinite(lon);
    const textQuery = [addressForm.street, addressForm.city, addressForm.state, addressForm.pincode, addressForm.country]
      .filter(Boolean)
      .join(', ')
      .trim();

    if (hasCoords) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lon}`, '_blank', 'noopener,noreferrer');
      return;
    }

    if (textQuery) {
      window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(textQuery)}`, '_blank', 'noopener,noreferrer');
      return;
    }

    window.open('https://www.google.com/maps', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8]">
      <Navbar />

      <main className="mx-auto max-w-[1280px] px-4 md:px-8 lg:px-10 py-8">
        <DemoModeBanner />
        <h1 className="text-[52px] leading-none font-bold text-[#1a2333]">Checkout</h1>
        <p className="mt-2 text-[22px] text-[#7b879d]">Complete your details to finish the order.</p>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
            <AddressSection addresses={addresses.filter((item) => !String(item?.street || '').startsWith(PICKUP_MARKER))} selectedAddressId={selectedAddressId} onSelectAddress={setSelectedAddressId} onAddAddress={() => setShowAddressForm(true)} loading={addressesLoading} />
            {showAddressForm && (
              <AddressForm
                value={addressForm}
                onChange={(field, val) => setAddressForm((prev) => ({ ...prev, [field]: val }))}
                onSubmit={handleSubmitAddress}
                onCancel={() => setShowAddressForm(false)}
                onUseCurrentLocation={handleUseCurrentLocation}
                onOpenMapPin={handleOpenMapPin}
                submitting={savingAddress}
                locating={locatingAddress}
              />
            )}
            <DeliveryMethodSection deliveryMethod={deliveryMethod} onChangeDeliveryMethod={setDeliveryMethod} />
            <PaymentMethodSection paymentMethod={paymentMethod} onChangePaymentMethod={setPaymentMethod} />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}>
            <SummarySidebar subtotal={totalAmount} deliveryMethod={deliveryMethod} placingOrder={placingOrder} onPlaceOrder={handlePlaceOrder} />
          </motion.div>
        </div>
      </main>

      <FloatingQuickActions />
      <Footer />
    </div>
  );
}