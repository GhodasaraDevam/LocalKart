import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './authContext';
import { cartService } from '../services/cartService';

const CartContext = createContext(null);

const normalizeCartItem = (item) => ({
  id: item.id,
  quantity: item.quantity,
  productId: item.productId || item.product?.id,
  product: item.product,
  price: Number(item.product?.price || 0),
  name: item.product?.name || 'Product',
  image: item.product?.imageUrl || '',
  subtotal: Number(item.quantity || 0) * Number(item.product?.price || 0),
});

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    try {
      const data = await cartService.getCart();
      setItems((Array.isArray(data) ? data : []).map(normalizeCartItem));
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  const addItem = async (productId, quantity = 1) => {
    await cartService.addToCart({ productId: Number(productId), quantity: Number(quantity) });
    await fetchCart();
  };

  const updateItemQuantity = async (productId, quantity) => {
    await cartService.updateCart({ productId: Number(productId), quantity: Number(quantity) });
    await fetchCart();
  };

  const removeItem = async (productId) => {
    await cartService.removeFromCart({ productId: Number(productId) });
    await fetchCart();
  };

  const clearCartLocal = () => setItems([]);

  const totalAmount = useMemo(() => items.reduce((sum, item) => sum + item.subtotal, 0), [items]);
  const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const value = useMemo(
    () => ({
      items,
      loading,
      totalAmount,
      totalItems,
      fetchCart,
      addItem,
      updateItemQuantity,
      removeItem,
      clearCartLocal,
    }),
    [items, loading, totalAmount, totalItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
