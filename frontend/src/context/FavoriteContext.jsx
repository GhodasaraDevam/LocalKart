import React, { createContext, useContext, useMemo, useState } from 'react';

const FavoriteContext = createContext(null);
const STORAGE_KEY = 'favoriteProducts';

const getInitialFavorites = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function FavoriteProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(getInitialFavorites);

  const persist = (next) => {
    setFavoriteIds(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const toggleFavorite = (productId) => {
    const id = Number(productId);
    const exists = favoriteIds.includes(id);
    const next = exists ? favoriteIds.filter((item) => item !== id) : [...favoriteIds, id];
    persist(next);
  };

  const clearFavorites = () => persist([]);

  const value = useMemo(
    () => ({
      favoriteIds,
      favoritesCount: favoriteIds.length,
      isFavorite: (productId) => favoriteIds.includes(Number(productId)),
      toggleFavorite,
      clearFavorites,
    }),
    [favoriteIds]
  );

  return <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoriteContext);
  if (!context) throw new Error('useFavorites must be used inside FavoriteProvider');
  return context;
}
