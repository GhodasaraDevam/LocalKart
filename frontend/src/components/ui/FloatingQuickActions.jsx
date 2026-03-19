import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ActionButton = ({ icon, label, onClick, badge }) => (
  <button
    type="button"
    onClick={onClick}
    className="relative w-11 h-11 rounded-xl bg-white border border-[#e4e8f0] text-[#4b5563] shadow-md hover:shadow-lg hover-lift inline-flex items-center justify-center"
    title={label}
    aria-label={label}
  >
    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{icon}</span>
    {badge > 0 && (
      <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-[#5f49f3] text-white text-[10px] font-bold leading-4 text-center">
        {badge > 9 ? '9+' : badge}
      </span>
    )}
  </button>
);

export default function FloatingQuickActions() {
  const navigate = useNavigate();
  const { totalItems } = useCart();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2">
      <ActionButton icon="keyboard_arrow_up" label="Back to Top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
      <ActionButton icon="shopping_cart" label="Open Cart" onClick={() => navigate('/cart')} badge={totalItems} />
      <ActionButton icon="receipt_long" label="My Orders" onClick={() => navigate('/my-orders')} />
    </div>
  );
}
