import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import type { MenuItem } from "@/data/menu";
import {
  addToCart,
  cartCount,
  cartSubtotal,
  removeFromCart,
  setQuantity,
  type CartLine,
} from "@/lib/cart";
import { getMenuItem } from "@/lib/menu";

const STORAGE_KEY = "sorrel-cart-v1";

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartContextValue {
  entries: CartEntry[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  add: (id: string) => void;
  setItemQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredLines(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line): line is CartLine =>
        typeof line === "object" &&
        line !== null &&
        typeof (line as CartLine).id === "string" &&
        typeof (line as CartLine).quantity === "number" &&
        getMenuItem((line as CartLine).id) !== undefined,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setOpen] = useState(false);

  // The saved cart is read after the page is interactive so server and browser render the same first frame.
  useEffect(() => {
    setLines(readStoredLines());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage can be unavailable (private mode); the cart still works for this visit.
    }
  }, [lines, loaded]);

  const add = useCallback((id: string) => {
    const item = getMenuItem(id);
    if (!item) return;
    setLines((current) => addToCart(current, id));
    toast(`${item.name} added to your order`, {
      action: { label: "View order", onClick: () => setOpen(true) },
    });
  }, []);

  const setItemQuantity = useCallback((id: string, quantity: number) => {
    setLines((current) => setQuantity(current, id, quantity));
  }, []);

  const remove = useCallback((id: string) => {
    setLines((current) => removeFromCart(current, id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const entries = lines.flatMap((line) => {
      const item = getMenuItem(line.id);
      return item ? [{ item, quantity: line.quantity }] : [];
    });
    return {
      entries,
      count: cartCount(lines),
      subtotal: cartSubtotal(lines, (id) => getMenuItem(id)?.price),
      isOpen,
      setOpen,
      add,
      setItemQuantity,
      remove,
      clear,
    };
  }, [lines, isOpen, add, setItemQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
