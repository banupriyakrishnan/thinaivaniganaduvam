'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getProduct, type Product } from '@/data/products';

const STORAGE_KEY = 'tvn-cart-v1';
export const MAX_QTY = 20;

/** What we persist: only ids, sizes and quantities. Prices are always read
 *  fresh from /data/products.ts so edited prices apply to saved carts too. */
export interface CartLine {
  productId: string;
  size: string;
  qty: number;
}

export interface CartItem extends CartLine {
  key: string;
  product: Product;
  price: number;
  lineTotal: number;
}

interface CartState {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  /** Increments on every add – lets the navbar animate the cart icon */
  addTick: number;
  add: (productId: string, size: string, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartState | null>(null);

const lineKey = (productId: string, size: string) => `${productId}__${size}`;
const clampQty = (n: number) => Math.max(1, Math.min(MAX_QTY, Math.round(n)));

/** Validate whatever is in localStorage – it may be stale or tampered with. */
function sanitize(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  const out: CartLine[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const { productId, size, qty } = entry as Record<string, unknown>;
    if (typeof productId !== 'string' || typeof size !== 'string' || typeof qty !== 'number') continue;
    const product = getProduct(productId);
    if (!product || !product.packs.some((p) => p.size === size)) continue;
    if (!Number.isFinite(qty) || qty < 1) continue;
    out.push({ productId, size, qty: clampQty(qty) });
  }
  return out;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [addTick, setAddTick] = useState(0);

  // Load saved cart once on the client
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(sanitize(JSON.parse(raw)));
    } catch {
      /* storage unavailable (private mode) or corrupt JSON – start empty */
    }
    setHydrated(true);
  }, []);

  // Persist on change (after the initial load so we don't overwrite it)
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* quota exceeded / storage disabled – cart still works in memory */
    }
  }, [lines, hydrated]);

  // Keep multiple open tabs in sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
        setLines(sanitize(e.newValue ? JSON.parse(e.newValue) : []));
      } catch {
        /* ignore */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const add = useCallback((productId: string, size: string, qty = 1) => {
    setLines((prev) => {
      const key = lineKey(productId, size);
      const idx = prev.findIndex((l) => lineKey(l.productId, l.size) === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: clampQty(next[idx].qty + qty) };
        return next;
      }
      return [...prev, { productId, size, qty: clampQty(qty) }];
    });
    setAddTick((t) => t + 1);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty < 1
        ? prev.filter((l) => lineKey(l.productId, l.size) !== key)
        : prev.map((l) => (lineKey(l.productId, l.size) === key ? { ...l, qty: clampQty(qty) } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l.productId, l.size) !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((l) => {
        const product = getProduct(l.productId);
        const pack = product?.packs.find((p) => p.size === l.size);
        if (!product || !pack) return [];
        return [
          {
            ...l,
            key: lineKey(l.productId, l.size),
            product,
            price: pack.price,
            lineTotal: pack.price * l.qty,
          },
        ];
      }),
    [lines],
  );

  const count = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.lineTotal, 0);

  const value = useMemo<CartState>(
    () => ({ items, count, subtotal, isOpen, addTick, add, setQty, remove, clear, open, close }),
    [items, count, subtotal, isOpen, addTick, add, setQty, remove, clear, open, close],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
