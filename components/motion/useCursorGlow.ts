'use client';

import { useEffect, useRef } from 'react';

/** Sets --glow-x / --glow-y on the element as the cursor moves; fine pointers only. */
export function useCursorGlow<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--glow-x', `${e.clientX - r.left}px`);
      el.style.setProperty('--glow-y', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);
  return ref;
}
