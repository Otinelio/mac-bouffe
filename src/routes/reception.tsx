import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Check, CheckCheck, Flame, LogOut, Printer, ShoppingBag, TrendingUp } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { PinGate } from "@/components/PinGate";
import { loadOrders, updateOrderStatus, type Order, type OrderStatus } from "@/context/OrdersContext";
import { formatFCFA, getConfig } from "@/lib/config";

export const Route = createFileRoute("/reception")({
  component: ReceptionPage,
});

const STATUS_INFO: Record<OrderStatus, { label: string; dot: string; next?: OrderStatus; nextLabel?: string; NextIcon?: React.ComponentType<{ size?: number }> }> = {
  Pending: { label: "En attente", dot: "bg-orange-500", next: "Confirmed", nextLabel: "Confirmer", NextIcon: Check },
  Confirmed: { label: "Confirmée", dot: "bg-blue-500", next: "Ready", nextLabel: "Prête", NextIcon: Bell },
  Ready: { label: "Prête", dot: "bg-green-500", next: "Served", nextLabel: "Servie", NextIcon: CheckCheck },
  Served: { label: "Servie", dot: "bg-gray-500" },
};

function chime() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 880; o.type = "sine";
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    o.start(); o.stop(ctx.currentTime + 0.6);
  } catch {}
}

function ReceptionPage() {
  const [auth, setAuth] = useState(false);
  return auth ? <ReceptionDash /> : <PinGate correctPin={getConfig().receptionPin} title="Accès Réception" onSuccess={() => setAuth(true)} />;
}

function ReceptionDash() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [now, setNow] = useState(Date.now());
  const [alert, setAlert] = useState<Order | null>(null);
  const seenRef = useRef<Set<string>>(new Set());
  const initRef = useRef(false);
  const [qrCount, setQrCount] = useState(10);

  useEffect(() => {
    const tick = () => {
      const all = loadOrders();
      setOrders(all);
      if (!initRef.current) {
        all.forEach((o) => seenRef.current.add(o.id));
        initRef.current = true;
        return;
      }
      const fresh = all.find((o) => !seenRef.current.has(o.id));
      if (fresh) {
        chime();
        setAlert(fresh);
        setTimeout(() => setAlert(null), 5000);
      }
      all.forEach((o) => seenRef.current.add(o.id));
    };
    tick();
    const i = setInterval(tick, 4000);
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => { clearInterval(i); clearInterval(t); };
  }, []);

  // Browser tab unread count
  useEffect(() => {
    const unread = orders.filter((o) => o.status === "Pending").length;
    document.title = unread > 0 ? `(${unread}) Nouvelles Commandes — Réception` : "Réception — MAC BOUFFE";
  }, [orders]);

  const todayOrders = useMemo(() => {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    return orders.filter((o) => o.timestamp >= start.getTime());
  }, [orders]);
  const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const topItem = (() => {
    const map = new Map<string, number>();
    todayOrders.forEach((o) => o.items.forEach((i) => map.set(i.name, (map.get(i.name) || 0) + i.qty)));
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  })();

  const active = orders.filter((o) => o.status !== "Served");

  const printQRs = () => {
    const w = window.open("", "_blank");
    if (!w) return;
    const baseUrl = window.location.origin;
    const cards = Array.from({ length: qrCount }, (_, i) => i + 1).map((n) => `
      <div style="border:2px solid #111; padding:16px; text-align:center; border-radius:16px; margin:6px; display:inline-block; width:230px; background:#fff;">
        <div style="font-family:'Bebas Neue',sans-serif; color:#F4C400; font-size:28px; background:#111; padding:6px 0; border-radius:8px;">MAC BOUFFE</div>
        <div id="qr-${n}" style="margin:12px auto;"></div>
        <div style="font-family:sans-serif; font-weight:bold;">Table ${n}</div>
        <div style="font-size:11px; color:#666; word-break:break-all;">${baseUrl}/table/${n}</div>
      </div>`).join("");
    w.document.write(`<html><head><title>QR Codes Mac Bouffe</title><script src="https://cdn.jsdelivr.net/npm/qrcode@1/build/qrcode.min.js"></script></head><body style="font-family:sans-serif; background:#eee; padding:10px;">${cards}<script>
      Array.from({length: ${qrCount}}, (_,i)=>i+1).forEach(n=>{ QRCode.toCanvas(document.getElementById('qr-'+n), '${baseUrl}/table/'+n, {width:160}); });
      setTimeout(()=>window.print(), 800);
    </script></body></html>`);
    w.document.close();
  };

  const fmtAgo = (ts: number) => {
    const m = Math.floor((now - ts) / 60000);
    if (m < 1) return "à l'instant";
    if (m < 60) return `il y a ${m} min`;
    return `il y a ${Math.floor(m / 60)}h`;
  };

  return (
    <div className="min-h-screen bg-charcoal text-cream pb-10">
      <header className="border-b border-yellow/40 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="font-display text-2xl text-yellow">MAC BOUFFE — RÉCEPTION</div>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-sm font-ui uppercase">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" /> En direct
          </span>
          <span className="text-sm text-cream/70 font-body">{new Date(now).toLocaleString("fr-FR")}</span>
          <button onClick={() => location.reload()} className="inline-flex items-center gap-1 text-cream/80 hover:text-yellow text-sm"><LogOut size={14} /> Quitter</button>
        </div>
      </header>

      <AnimatePresence>
        {alert && (
          <motion.div initial={{ y: -60 }} animate={{ y: 0 }} exit={{ y: -60 }}
            className="bg-red text-white text-center py-3 font-ui font-bold uppercase">
            Nouvelle commande — Table {alert.tableNumber}
          </motion.div>
        )}
      </AnimatePresence>

      <section className="px-5 py-6 grid sm:grid-cols-3 gap-4">
        {[
          { Icon: ShoppingBag, label: "Commandes aujourd'hui", value: todayOrders.length },
          { Icon: TrendingUp, label: "Chiffre du jour", value: `${formatFCFA(todayRevenue)} FCFA` },
          { Icon: Flame, label: "Plat le plus commandé", value: topItem },
        ].map(({ Icon, label, value }) => (
          <div key={label} className="bg-card rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow text-charcoal flex items-center justify-center"><Icon size={22} /></div>
            <div>
              <div className="text-xs font-ui uppercase text-cream/70">{label}</div>
              <div className="font-display text-2xl text-yellow">{value}</div>
            </div>
          </div>
        ))}
      </section>

      <section className="px-5">
        <h2 className="font-display text-3xl text-yellow mb-4">COMMANDES EN COURS</h2>
        {active.length === 0 && <div className="text-cream/60 font-body py-10 text-center">Aucune commande active.</div>}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {active.map((o) => {
              const s = STATUS_INFO[o.status];
              return (
                <motion.div key={o.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-card rounded-2xl p-5 border-l-4 border-yellow">
                  <div className="flex items-center justify-between">
                    <span className="bg-yellow text-charcoal font-display text-lg px-3 py-1 rounded-full">TABLE {o.tableNumber}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-ui uppercase">
                      <span className={`w-2 h-2 rounded-full ${s.dot}`} /> {s.label}
                    </span>
                  </div>
                  <div className="mt-3 font-ui font-bold text-cream">{o.customerName}</div>
                  <div className="text-xs text-cream/60 font-body">{fmtAgo(o.timestamp)}</div>
                  <div className="mt-3 text-sm space-y-0.5">
                    {o.items.map((i) => (
                      <div key={i.id} className="flex justify-between text-cream/90 font-body">
                        <span>{i.name} x{i.qty}</span><span>{formatFCFA(i.qty * i.price)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-yellow/20 flex justify-between font-ui font-bold">
                    <span className="uppercase text-cream/70 text-sm">Total</span>
                    <span className="font-display text-yellow text-2xl">{formatFCFA(o.total)} FCFA</span>
                  </div>
                  {s.next && s.NextIcon && (
                    <button onClick={() => updateOrderStatus(o.id, s.next!)}
                      className="mt-3 w-full h-10 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase inline-flex items-center justify-center gap-1">
                      <s.NextIcon size={16} /> {s.nextLabel}
                    </button>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </section>

      <section className="px-5 mt-12">
        <h2 className="font-display text-3xl text-yellow mb-4">QR CODES TABLES</h2>
        <div className="bg-card rounded-2xl p-5 flex flex-wrap items-end gap-4">
          <label className="font-body text-cream/90">
            <span className="block text-xs font-ui uppercase text-cream/70 mb-1">Nombre de tables</span>
            <input type="number" min={1} max={50} value={qrCount} onChange={(e) => setQrCount(Math.min(50, Math.max(1, Number(e.target.value))))}
              className="bg-charcoal border border-yellow/40 rounded-xl px-3 h-10 w-32 text-cream outline-none" />
          </label>
          <button onClick={printQRs} className="bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-10 rounded-full inline-flex items-center gap-2">
            <Printer size={16} /> Imprimer tout
          </button>
        </div>
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {Array.from({ length: Math.min(qrCount, 8) }, (_, i) => i + 1).map((n) => (
            <div key={n} className="bg-cream rounded-2xl p-3 text-center">
              <QRCodeSVG value={`${typeof window !== "undefined" ? window.location.origin : ""}/table/${n}`} size={120} className="mx-auto" />
              <div className="mt-2 font-ui font-bold uppercase text-charcoal text-sm">Table {n}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
