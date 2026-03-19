import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from './navbar';
import { orderService } from '../services/orderService';
import { useToast } from '../context/ToastContext';

const STATUS_STEPS = [
  { key: 'PENDING', label: 'Order Placed' },
  { key: 'CONFIRMED', label: 'Order Confirmed' },
  { key: 'SHIPPED', label: 'Out for Delivery' },
  { key: 'DELIVERED', label: 'Delivered' },
];

const STATUS_INDEX = {
  PENDING: 0,
  CONFIRMED: 1,
  SHIPPED: 2,
  DELIVERED: 3,
  CANCELLED: 0,
  REJECTED: 0,
};

const PICKUP_MARKER = '[STORE_PICKUP]';

const isPickupOrder = (order) => String(order?.address?.street || '').startsWith(PICKUP_MARKER);

const buildAddress = (order) => {
  if (isPickupOrder(order)) {
    return [
      order?.seller?.shop?.name,
      order?.seller?.shop?.address,
      order?.seller?.shop?.city,
      order?.seller?.shop?.state,
      order?.seller?.shop?.pincode,
    ].filter(Boolean).join(', ') || 'Pickup store location unavailable';
  }

  if (!order?.address) return 'Address unavailable';
  return [
    order.address.street,
    order.address.city,
    order.address.state,
    order.address.pincode,
  ].filter(Boolean).join(', ');
};

export default function TrackOrder() {
  const { orderId } = useParams();
  const toast = useToast();
  const [loading, setLoading] = React.useState(true);
  const [order, setOrder] = React.useState(null);

  React.useEffect(() => {
    const load = async () => {
      if (!orderId) return;
      try {
        setLoading(true);
        const data = await orderService.getOrderTracking(orderId);
        setOrder(data || null);
      } catch (error) {
        setOrder(null);
        toast.error(error?.response?.data?.error || 'Unable to fetch tracking details.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [orderId, toast]);

  const status = String(order?.status || 'PENDING').toUpperCase();
  const currentIndex = STATUS_INDEX[status] ?? 0;
  const canTrackOnMap = status !== 'CANCELLED' && status !== 'REJECTED';
  const pickup = isPickupOrder(order);

  const openDirections = () => {
    if (!order) return;

    const lat = Number(pickup ? order?.seller?.shop?.latitude : order?.address?.latitude);
    const lng = Number(pickup ? order?.seller?.shop?.longitude : order?.address?.longitude);
    const hasCoords = Number.isFinite(lat) && Number.isFinite(lng);
    const fallbackAddress = encodeURIComponent(buildAddress(order));
    const destination = hasCoords ? `${lat},${lng}` : fallbackAddress;

    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8]">
      <Navbar />

      <main className="mx-auto max-w-[1100px] px-4 py-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-[#1a2333]">Track Order</h1>
            <p className="mt-1 text-[#64748b]">Order #{orderId}</p>
          </div>
          <Link to="/my-orders" className="h-10 px-4 rounded-lg border border-[#d7ddeb] text-[#475569] inline-flex items-center">
            Back to My Orders
          </Link>
        </div>

        {loading ? (
          <div className="mt-6 bg-white border border-[#e4e8f0] rounded-2xl p-6 text-[#64748b]">Loading tracking details...</div>
        ) : !order ? (
          <div className="mt-6 bg-white border border-[#e4e8f0] rounded-2xl p-6 text-[#ef4444]">Order not found.</div>
        ) : (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 bg-white border border-[#e4e8f0] rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-[#1a2333]">Delivery Timeline</h2>
              <div className="mt-6 space-y-4">
                {STATUS_STEPS.map((step, idx) => {
                  const done = idx <= currentIndex;
                  return (
                    <div className="flex items-center gap-3" key={step.key}>
                      <span className={done ? 'w-6 h-6 rounded-full bg-[#5f49f3] text-white grid place-items-center' : 'w-6 h-6 rounded-full border border-[#c7d1e4] text-[#94a3b8] grid place-items-center'}>
                        <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>
                          {done ? 'check' : 'radio_button_unchecked'}
                        </span>
                      </span>
                      <div>
                        <p className={done ? 'font-semibold text-[#1a2333]' : 'font-semibold text-[#94a3b8]'}>{step.label}</p>
                        {idx === currentIndex && <p className="text-xs text-[#64748b]">Current status</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <aside className="bg-white border border-[#e4e8f0] rounded-2xl p-6 h-fit">
              <h3 className="text-xl font-bold text-[#1a2333]">Order Details</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between"><span className="text-[#64748b]">Status</span><span className="font-semibold text-[#1a2333]">{status}</span></div>
                <div className="flex items-center justify-between"><span className="text-[#64748b]">Mode</span><span className="font-semibold text-[#1a2333]">{pickup ? 'Store Pickup' : 'Home Delivery'}</span></div>
                <div className="flex items-center justify-between"><span className="text-[#64748b]">Total</span><span className="font-semibold text-[#1a2333]">₹{Number(order.totalAmount || 0).toFixed(2)}</span></div>
                <div>
                  <p className="text-[#64748b]">{pickup ? 'Pickup Store' : 'Address'}</p>
                  <p className="mt-1 font-medium text-[#1a2333]">{buildAddress(order)}</p>
                </div>
              </div>

              <button
                disabled={!canTrackOnMap}
                onClick={openDirections}
                type="button"
                className="mt-5 h-11 w-full rounded-lg bg-[#5f49f3] text-white font-semibold disabled:opacity-50"
              >
                Open in Maps
              </button>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
