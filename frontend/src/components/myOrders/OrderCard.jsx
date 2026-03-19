import React from 'react';
import OrderTimeline from './OrderTimeline';

const OrderCard = ({ order, onTrack }) => {
  if (!order) return null;

  const totalItems = (order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
  const etaLabel = order.status === 'SHIPPED' ? 'Est. Arrival: 18 mins' : `Status: ${order.status}`;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 hover-lift card-shimmer">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            alt={order.seller?.shop?.name || 'Shop'}
            className="w-14 h-14 rounded-xl object-cover"
            src={order.items?.[0]?.product?.imageUrl || 'https://placehold.co/200x200/e2e8f0/64748b?text=Order'}
          />
          <div>
            <h3 className="text-2xl font-semibold text-slate-800">{order.seller?.shop?.name || 'LocalKart Seller'}</h3>
            <p className="text-sm text-slate-500">Order #LK-{order.id} • {totalItems} Items</p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-[#6b4cf6] font-semibold text-lg">{etaLabel}</p>
          <button onClick={() => onTrack?.(order)} className="mt-2 px-4 py-2 bg-[#6b4cf6] text-white rounded-lg text-sm font-semibold hover:bg-[#5d40e8] transition-colors btn-glow" type="button">
            <span className="material-symbols-outlined align-middle mr-1" style={{ fontSize: '14px' }}>
              location_on
            </span>
            Track Delivery
          </button>
        </div>
      </div>

      <OrderTimeline status={order.status} createdAt={order.createdAt} />
    </div>
  );
};

export default OrderCard;
