'use client';

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';

type Tone = 'success' | 'error';
type Toast = { msg: string; tone: Tone } | null;

const ToastContext = createContext<{ show: (msg: string, tone?: Tone) => void }>({ show: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback((msg: string, tone: Tone = 'success') => {
    clearTimeout(timer.current);
    setToast({ msg, tone });
    timer.current = setTimeout(() => setToast(null), 3000);
  }, []);
  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      {/* bottom offset clears the mobile tab bar */}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center md:bottom-8">
        {toast && (
          <p className={`toast-in rounded-btn border px-4 py-2 text-sm shadow-lg ${toast.tone === 'error' ? 'border-red-400/40 bg-card-2 text-red-200' : 'border-line bg-card-2 text-text'}`}>
            {toast.msg}
          </p>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
