import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { MAX_QTY, toLines, type OrderLine } from './orders';

/** An order that has been sent and is waiting for its PayNow payment. */
export interface PlacedOrder {
  reference: string;
  total: number;
}

export type CartView = 'cart' | 'details' | 'pay';

interface Cart {
  lines: OrderLine[];
  count: number;
  setQty: (productId: string, qty: number) => void;
  /** Adds to the cart and opens it. */
  add: (productId: string, qty: number) => void;
  clear: () => void;
  placed: PlacedOrder | null;
  setPlaced: (o: PlacedOrder | null) => void;
  /** Which step the cart drawer shows; null = closed. */
  view: CartView | null;
  setView: (v: CartView | null) => void;
}

const CartContext = createContext<Cart | null>(null);

// Kept in this browser only, so a refresh doesn't empty the cart or lose the payment reference.
const CART_KEY = 'wello-cart';
const PLACED_KEY = 'wello-order';

const clamp = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.floor(n) || 0));

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}
function write(key: string, value: unknown) {
  try {
    if (value) localStorage.setItem(key, JSON.stringify(value));
    else localStorage.removeItem(key);
  } catch {
    /* storage blocked: the cart still works until the page closes */
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [view, setView] = useState<CartView | null>(null);
  const [loaded, setLoaded] = useState(false);

  // After mount, so the prerendered HTML (an empty cart) matches.
  useEffect(() => {
    const saved = read(CART_KEY);
    if (saved && typeof saved === 'object') {
      setItems(Object.fromEntries(Object.entries(saved).map(([id, n]) => [id, clamp(Number(n))])));
    }
    const order = read(PLACED_KEY) as Partial<PlacedOrder> | null;
    if (typeof order?.reference === 'string' && typeof order.total === 'number') {
      setPlaced({ reference: order.reference, total: order.total });
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) write(CART_KEY, Object.values(items).some(Boolean) ? items : null);
  }, [items, loaded]);
  useEffect(() => {
    if (loaded) write(PLACED_KEY, placed);
  }, [placed, loaded]);

  const setQty = useCallback((id: string, qty: number) => setItems((s) => ({ ...s, [id]: clamp(qty) })), []);
  const add = useCallback((id: string, qty: number) => {
    setItems((s) => ({ ...s, [id]: clamp((s[id] ?? 0) + qty) }));
    setView('cart');
  }, []);
  const clear = useCallback(() => setItems({}), []);

  const value = useMemo(() => {
    const lines = toLines(items);
    return { lines, count: lines.reduce((n, l) => n + l.qty, 0), setQty, add, clear, placed, setPlaced, view, setView };
  }, [items, placed, view, setQty, add, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): Cart {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart needs <CartProvider>');
  return cart;
}
