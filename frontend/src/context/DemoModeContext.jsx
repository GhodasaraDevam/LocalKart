import React, { createContext, useContext, useMemo, useState } from 'react';

const DEMO_MODE_KEY = 'localkart:demo-mode';

const DemoModeContext = createContext(null);

export function DemoModeProvider({ children }) {
  const [isDemoMode, setIsDemoMode] = useState(() => {
    try {
      return localStorage.getItem(DEMO_MODE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const setDemoMode = (value) => {
    const nextValue = Boolean(value);
    setIsDemoMode(nextValue);
    try {
      localStorage.setItem(DEMO_MODE_KEY, String(nextValue));
    } catch {
      // ignore storage write errors
    }
  };

  const value = useMemo(() => ({ isDemoMode, setDemoMode }), [isDemoMode]);

  return <DemoModeContext.Provider value={value}>{children}</DemoModeContext.Provider>;
}

export function useDemoMode() {
  const context = useContext(DemoModeContext);
  if (!context) {
    throw new Error('useDemoMode must be used within DemoModeProvider');
  }
  return context;
}
