import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CartLine } from "./CartContext";

export type OrderStatus = "Pending" | "Confirmed" | "Ready" | "Served";

export interface Order {
  id: string;
  tableNumber: string;
  customerName: string;
  items: { id: string; name: string; price: number; qty: number }[];
  total: number;
  timestamp: number;
  status: OrderStatus;
}

const KEY = "macbouffe.orders.v1";

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
export function saveOrders(o: Order[]) {
  localStorage.setItem(KEY, JSON.stringify(o));
  window.dispatchEvent(new Event("macbouffe:orders"));
}

export function createOrder(tableNumber: string, customerName: string, lines: CartLine[]): Order {
  const order: Order = {
    id: `O-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tableNumber,
    customerName,
    items: lines.map((l) => ({ id: l.item.id, name: l.item.name, price: l.item.price, qty: l.qty })),
    total: lines.reduce((s, l) => s + l.qty * l.item.price, 0),
    timestamp: Date.now(),
    status: "Pending",
  };
  const all = loadOrders();
  saveOrders([order, ...all]);
  return order;
}
export function updateOrderStatus(id: string, status: OrderStatus) {
  saveOrders(loadOrders().map((o) => (o.id === id ? { ...o, status } : o)));
}

interface OrdersCtx { orders: Order[]; reload: () => void }
const Ctx = createContext<OrdersCtx | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const reload = () => setOrders(loadOrders());
  useEffect(() => {
    reload();
    const onChange = () => reload();
    window.addEventListener("macbouffe:orders", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("macbouffe:orders", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);
  return <Ctx.Provider value={{ orders, reload }}>{children}</Ctx.Provider>;
}
export function useOrders() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useOrders must be inside OrdersProvider");
  return c;
}
