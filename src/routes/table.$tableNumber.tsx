import { createFileRoute, useParams } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { BurgerIcon } from "@/components/SauceSplash";
import { CATEGORIES, loadMenu, type Category, type MenuItem } from "@/lib/menu-data";
import { MenuItemCard } from "@/components/MenuItemCard";
import { useCart } from "@/context/CartContext";
import { createOrder, loadOrders, type Order } from "@/context/OrdersContext";
import { formatFCFA } from "@/lib/config";

export const Route = createFileRoute("/table/$tableNumber")({
  component: TablePage,
});

function TablePage() {
  const { tableNumber } = useParams({ from: "/table/$tableNumber" });
  const [active, setActive] = useState<Category>("Burgers");
  const [items, setItems] = useState<MenuItem[]>(loadMenu());
  const { lines, total, count, clear, setQty, remove } = useCart();
  const [name, setName] = useState("");
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const r = () => setItems(loadMenu());
    window.addEventListener("macbouffe:menu", r);
    return () => window.removeEventListener("macbouffe:menu", r);
  }, []);

  // Poll order status
  useEffect(() => {
    if (!order) return;
    const t = setInterval(() => {
      const found = loadOrders().find((o) => o.id === order.id);
      if (found) setOrder(found);
    }, 3000);
    return () => clearInterval(t);
  }, [order]);

  const submit = () => {
    if (!name.trim() || lines.length === 0) return;
    const o = createOrder(tableNumber, name.trim(), lines);
    setOrder(o);
    clear();
  };

  if (order) {
    const statusMap = {
      Pending: { label: "En attente", color: "bg-orange-500" },
      Confirmed: { label: "Confirmée", color: "bg-blue-500" },
      Ready: { label: "Prête", color: "bg-green-500" },
      Served: { label: "Servie", color: "bg-gray-500" },
    } as const;
    const s = statusMap[order.status];
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center p-4">
        <div className="bg-card rounded-2xl p-8 max-w-md w-full text-center">
          <div className="mx-auto w-20 h-20 rounded-full bg-yellow text-charcoal flex items-center justify-center mb-4">
            <Check size={42} strokeWidth={3} />
          </div>
          <h1 className="font-display text-4xl text-yellow">COMMANDE ENVOYÉE !</h1>
          <p className="font-body text-cream/80 mt-2">Notre équipe confirme votre commande dans un instant.</p>
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal border border-yellow/30">
            <span className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
            <span className="font-ui uppercase text-cream text-sm">{s.label}</span>
          </div>
          <div className="mt-6 text-left bg-charcoal rounded-2xl p-4 border border-yellow/20">
            <div className="font-ui uppercase text-xs text-cream/70 mb-2">Table {order.tableNumber} — {order.customerName}</div>
            {order.items.map((i) => (
              <div key={i.id} className="flex justify-between text-cream font-body text-sm">
                <span>{i.name} x{i.qty}</span><span>{formatFCFA(i.qty * i.price)} FCFA</span>
              </div>
            ))}
            <div className="border-t border-yellow/20 mt-2 pt-2 flex justify-between font-ui font-bold text-yellow">
              <span>TOTAL</span><span className="font-display">{formatFCFA(order.total)} FCFA</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-charcoal pb-32">
      <header className="bg-charcoal border-b border-yellow/40 px-4 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2 text-yellow">
          <BurgerIcon size={26} />
          <span className="font-display text-2xl">MAC BOUFFE</span>
        </div>
        <span className="bg-red text-white font-ui font-bold uppercase px-4 py-1.5 rounded-full text-sm">Table {tableNumber}</span>
      </header>

      <div className="px-4 py-4 overflow-x-auto sticky top-[68px] z-20 bg-charcoal/95 backdrop-blur border-b border-yellow/20">
        <div className="flex gap-2 min-w-max">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-5 h-10 rounded-full font-ui font-bold uppercase text-sm whitespace-nowrap ${
                active === c ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream"
              }`}>{c}</button>
          ))}
        </div>
      </div>

      <section className="px-4 py-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.filter((i) => i.category === active).map((i) => <MenuItemCard key={i.id} item={i} />)}
        </div>
      </section>

      {/* Cart bar */}
      {count > 0 && (
        <motion.div initial={{ y: 100 }} animate={{ y: 0 }} className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-yellow/30 p-4">
          <div className="max-w-3xl mx-auto space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre prénom (pour la cuisine)"
              className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-11 text-cream outline-none focus:border-yellow" />
            <div className="max-h-32 overflow-y-auto space-y-1">
              {lines.map((l) => (
                <div key={l.item.id} className="flex items-center gap-2 text-sm">
                  <span className="flex-1 text-cream font-body truncate">{l.item.name}</span>
                  <button onClick={() => setQty(l.item.id, l.qty - 1)} className="w-6 h-6 rounded-full bg-charcoal border border-yellow/40 text-yellow">−</button>
                  <span className="text-cream w-4 text-center">{l.qty}</span>
                  <button onClick={() => setQty(l.item.id, l.qty + 1)} className="w-6 h-6 rounded-full bg-yellow text-charcoal">+</button>
                  <button onClick={() => remove(l.item.id)} className="text-red text-xs ml-1">X</button>
                </div>
              ))}
            </div>
            <button onClick={submit} disabled={!name.trim()}
              className="w-full h-12 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase inline-flex items-center justify-center gap-2 disabled:opacity-50">
              <ShoppingCart size={18} /> {count} articles — {formatFCFA(total)} FCFA — Envoyer
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
