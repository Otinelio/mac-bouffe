import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { MenuItem } from "@/lib/menu-data";

export interface CartLine { item: MenuItem; qty: number }
interface CartCtx {
  lines: CartLine[];
  count: number;
  total: number;
  add: (item: MenuItem) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (b: boolean) => void;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "macbouffe.cart.v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  const add = (item: MenuItem) =>
    setLines((p) => {
      const f = p.find((l) => l.item.id === item.id);
      if (f) return p.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...p, { item, qty: 1 }];
    });
  const remove = (id: string) => setLines((p) => p.filter((l) => l.item.id !== id));
  const setQty = (id: string, qty: number) =>
    setLines((p) => (qty <= 0 ? p.filter((l) => l.item.id !== id) : p.map((l) => (l.item.id === id ? { ...l, qty } : l))));
  const clear = () => setLines([]);

  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0);

  return (
    <Ctx.Provider value={{ lines, count, total, add, remove, setQty, clear, open, setOpen }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be inside CartProvider");
  return c;
}
