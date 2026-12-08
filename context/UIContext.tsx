'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Category } from '@/data/products';

export type ShopFilter = 'all' | Category;

interface UIState {
  /** Active shop category – shared so the Five Lands cards can filter the shop */
  filter: ShopFilter;
  setFilter: (f: ShopFilter) => void;
  /** True once the opening splash has finished (or was skipped / already seen) */
  introDone: boolean;
  setIntroDone: (v: boolean) => void;
}

const UIContext = createContext<UIState | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<ShopFilter>('all');
  const [introDone, setIntroDone] = useState(false);

  const value = useMemo(
    () => ({ filter, setFilter, introDone, setIntroDone }),
    [filter, introDone],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIState {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used inside <UIProvider>');
  return ctx;
}
