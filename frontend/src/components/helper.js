const rawApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export const BASE_URL = String(rawApiUrl).replace(/\/+$/, '');

export const buildAssetUrl = (path) => {
  if (!path) return '';
  const normalized = String(path);
  if (/^https?:\/\//i.test(normalized)) return normalized;
  return `${BASE_URL}/${normalized.replace(/^\//, '')}`;
};