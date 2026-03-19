import React from 'react';

const getStatusClass = (status) => {
  const normalized = String(status || '').toUpperCase();
  if (normalized === 'DELIVERED') return 'bg-green-100 text-green-700';
  if (normalized === 'CANCELLED' || normalized === 'REJECTED') return 'bg-slate-100 text-slate-500';
  return 'bg-amber-100 text-amber-700';
};

const OrderHistoryList = ({ orders = [], onOrderAgain, loading = false }) => {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-slate-400">history</span>
          Order History
        </h2>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm rounded-lg bg-white border border-slate-200 text-slate-700" type="button">
            This Month
          </button>
          <button className="px-4 py-2 text-sm rounded-lg bg-white border border-slate-200 text-slate-700" type="button">
            Filters
          </button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="h-5 w-40 rounded bg-slate-200 animate-pulse" />
              <div className="mt-3 h-4 w-64 rounded bg-slate-100 animate-pulse" />
            </div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-slate-500">
          No past orders yet. Completed orders will appear here.
        </div>
      ) : (
      <div className="space-y-4">
        {orders.map((order) => {
          const itemCount = (order.items || []).reduce((sum, item) => sum + Number(item.quantity || 0), 0);
          const meta = `${new Date(order.createdAt).toLocaleDateString()} • ₹${Number(order.totalAmount || 0).toFixed(2)} • ${itemCount} Items`;
          const image = order.items?.[0]?.product?.imageUrl || 'https://placehold.co/160x160/e2e8f0/64748b?text=Order';
          return (
          <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between hover-lift card-shimmer" key={order.id}>
            <div className="flex items-center gap-4">
              <img alt={order.seller?.shop?.name || 'Order'} className="w-12 h-12 rounded-xl object-cover" src={image} />
              <div>
                <h3 className="text-2xl font-semibold text-slate-800">{order.seller?.shop?.name || 'LocalKart Seller'}</h3>
                <p className="text-sm text-slate-500">{meta}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 text-xs rounded-full font-medium ${getStatusClass(order.status)}`}>{order.status}</span>
              <button onClick={() => onOrderAgain?.(order)} className="px-4 py-2 text-sm rounded-lg bg-[#f2efff] text-[#6b4cf6] font-semibold hover:bg-[#e9e3ff] transition-colors" type="button">
                Order Again
              </button>
            </div>
          </div>
        );})}
      </div>
      )}

      <div className="text-center mt-8">
        <button className="text-[#6b4cf6] font-semibold hover:underline" type="button">
          View All History
        </button>
      </div>
    </section>
  );
};

export default OrderHistoryList;
