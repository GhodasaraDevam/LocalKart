import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ToastContext = createContext(null);

const iconByType = {
  success: 'check_circle',
  error: 'error',
  info: 'info',
};

const classesByType = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  error: 'border-red-200 bg-red-50 text-red-700',
  info: 'border-indigo-200 bg-indigo-50 text-indigo-700',
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message, type = 'info', duration = 2800) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  const value = useMemo(
    () => ({
      show: pushToast,
      success: (message, duration) => pushToast(message, 'success', duration),
      error: (message, duration) => pushToast(message, 'error', duration),
      info: (message, duration) => pushToast(message, 'info', duration),
    }),
    [pushToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-20 z-[9999] space-y-2 w-[min(92vw,360px)]">
        {toasts.map((toast) => (
          <div key={toast.id} className={`rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm ${classesByType[toast.type] || classesByType.info}`}>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>{iconByType[toast.type] || iconByType.info}</span>
              <p className="text-sm font-medium leading-5">{toast.message}</p>
              <button type="button" className="ml-auto opacity-70 hover:opacity-100" onClick={() => removeToast(toast.id)}>
                <span className="material-symbols-outlined" style={{ fontSize: '17px' }}>close</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}
