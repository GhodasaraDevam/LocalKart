import React from 'react';

const steps = [
  { key: 'PENDING', label: 'Placed', icon: 'check' },
  { key: 'CONFIRMED', label: 'Preparing', icon: 'restaurant' },
  { key: 'SHIPPED', label: 'In Transit', icon: 'local_shipping' },
  { key: 'DELIVERED', label: 'Delivered', icon: 'home' },
];

const OrderTimeline = ({ status = 'PENDING', createdAt }) => {
  const currentIndex = Math.max(0, steps.findIndex((step) => step.key === status));

  return (
    <div className="mt-6">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[3px] bg-slate-200" />
        <div
          className="absolute left-4 top-1/2 -translate-y-1/2 h-[3px] bg-[#6b4cf6]"
          style={{ right: `${Math.max(0, (3 - currentIndex) * 33)}%` }}
        />

        {steps.map((step, index) => {
          const active = index <= currentIndex;
          return (
          <div className="relative z-10 flex flex-col items-center min-w-[86px]" key={step.key}>
            <div
              className={
                active
                  ? 'w-8 h-8 rounded-full bg-[#6b4cf6] text-white flex items-center justify-center'
                  : 'w-8 h-8 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center'
              }
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                {step.icon}
              </span>
            </div>
            <p className={active ? 'mt-3 text-[12px] font-semibold text-slate-800' : 'mt-3 text-[12px] font-semibold text-slate-400'}>{step.label}</p>
            <p className={active ? 'text-[10px] text-slate-400' : 'text-[10px] text-slate-300'}>{active ? new Date(createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Pending'}</p>
          </div>
        );})}
      </div>
    </div>
  );
};

export default OrderTimeline;
