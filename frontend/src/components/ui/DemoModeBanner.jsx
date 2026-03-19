import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDemoMode } from '../../context/DemoModeContext';

const demoSteps = [
  { label: 'Discover', path: '/' },
  { label: 'Browse Products', path: '/products' },
  { label: 'Review Cart', path: '/cart' },
  { label: 'Checkout', path: '/checkout' },
  { label: 'Track Order', path: '/my-orders' },
];

const pathIndex = (pathname) => {
  if (pathname.startsWith('/products')) return 1;
  if (pathname.startsWith('/cart')) return 2;
  if (pathname.startsWith('/checkout')) return 3;
  if (pathname.startsWith('/my-orders') || pathname.startsWith('/track-order') || pathname.startsWith('/order-confirmation')) return 4;
  return 0;
};

export default function DemoModeBanner() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDemoMode, setDemoMode } = useDemoMode();

  if (!isDemoMode) return null;

  const current = pathIndex(location.pathname);
  const nextStep = demoSteps[Math.min(current + 1, demoSteps.length - 1)];

  return (
    <section className="mb-6 rounded-2xl border border-[#ddd6fe] bg-gradient-to-r from-[#ede9fe] via-[#eef2ff] to-[#fff7ed] p-4 md:p-5 card-shimmer">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-[0.12em] text-[#5f49f3]">DEMO MODE</p>
          <h3 className="mt-1 text-xl md:text-2xl font-extrabold text-[#111827]">Judge Walkthrough Assistant</h3>
          <p className="text-sm text-[#64748b] mt-1">Follow this guided story to present LocalKart in 5 focused steps.</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => navigate(nextStep.path)} type="button" className="px-4 h-10 rounded-lg bg-[#5f49f3] text-white text-sm font-semibold hover-lift">
            Next: {nextStep.label}
          </button>
          <button onClick={() => setDemoMode(false)} type="button" className="px-4 h-10 rounded-lg border border-[#c7d2fe] text-[#4f46e5] text-sm font-semibold hover:bg-white">
            Exit Demo
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2">
        {demoSteps.map((step, idx) => {
          const done = idx <= current;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => navigate(step.path)}
              className={done ? 'h-9 rounded-lg bg-[#5f49f3] text-white text-xs font-semibold' : 'h-9 rounded-lg bg-white border border-[#e2e8f0] text-[#475569] text-xs font-semibold'}
            >
              {idx + 1}. {step.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
