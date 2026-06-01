import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { Q as QRCodeSVG } from "../_libs/qrcode.react.mjs";
import { P as PinGate } from "./PinGate-CRUXD22q.mjs";
import { g as getConfig, f as formatFCFA, u as updateOrderStatus, l as loadOrders } from "./router-j5s055px.mjs";
import { L as LogOut, j as ShoppingBag, k as TrendingUp, l as Flame, m as CheckCheck, B as Bell, C as Check, n as Printer } from "../_libs/lucide-react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const STATUS_INFO = {
  Pending: {
    label: "En attente",
    dot: "bg-orange-500",
    next: "Confirmed",
    nextLabel: "Confirmer",
    NextIcon: Check
  },
  Confirmed: {
    label: "Confirmée",
    dot: "bg-blue-500",
    next: "Ready",
    nextLabel: "Prête",
    NextIcon: Bell
  },
  Ready: {
    label: "Prête",
    dot: "bg-green-500",
    next: "Served",
    nextLabel: "Servie",
    NextIcon: CheckCheck
  },
  Served: {
    label: "Servie",
    dot: "bg-gray-500"
  }
};
function chime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g);
    g.connect(ctx.destination);
    o.frequency.value = 880;
    o.type = "sine";
    g.gain.setValueAtTime(1e-4, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + 0.6);
    o.start();
    o.stop(ctx.currentTime + 0.6);
  } catch {
  }
}
function ReceptionPage() {
  const [auth, setAuth] = reactExports.useState(false);
  return auth ? /* @__PURE__ */ jsxRuntimeExports.jsx(ReceptionDash, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(PinGate, { correctPin: getConfig().receptionPin, title: "Accès Réception", onSuccess: () => setAuth(true) });
}
function ReceptionDash() {
  const [orders, setOrders] = reactExports.useState([]);
  const [now, setNow] = reactExports.useState(Date.now());
  const [alert, setAlert] = reactExports.useState(null);
  const seenRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const initRef = reactExports.useRef(false);
  const [qrCount, setQrCount] = reactExports.useState(10);
  reactExports.useEffect(() => {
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
        setTimeout(() => setAlert(null), 5e3);
      }
      all.forEach((o) => seenRef.current.add(o.id));
    };
    tick();
    const i = setInterval(tick, 4e3);
    const t = setInterval(() => setNow(Date.now()), 3e4);
    return () => {
      clearInterval(i);
      clearInterval(t);
    };
  }, []);
  reactExports.useEffect(() => {
    const unread = orders.filter((o) => o.status === "Pending").length;
    document.title = unread > 0 ? `(${unread}) Nouvelles Commandes — Réception` : "Réception — MAC BOUFFE";
  }, [orders]);
  const todayOrders = reactExports.useMemo(() => {
    const start = /* @__PURE__ */ new Date();
    start.setHours(0, 0, 0, 0);
    return orders.filter((o) => o.timestamp >= start.getTime());
  }, [orders]);
  const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const topItem = (() => {
    const map = /* @__PURE__ */ new Map();
    todayOrders.forEach((o) => o.items.forEach((i) => map.set(i.name, (map.get(i.name) || 0) + i.qty)));
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
  })();
  const active = orders.filter((o) => o.status !== "Served");
  const printQRs = () => {
    const w = window.open("", "_blank");
    if (!w) return;
    const baseUrl = window.location.origin;
    const cards = Array.from({
      length: qrCount
    }, (_, i) => i + 1).map((n) => `
      <div style="border:2px solid #111; padding:16px; text-align:center; border-radius:16px; margin:6px; display:inline-block; width:230px; background:#fff;">
        <div style="font-family:'Bebas Neue',sans-serif; color:#F4C400; font-size:28px; background:#111; padding:6px 0; border-radius:8px;">MAC BOUFFE</div>
        <div id="qr-${n}" style="margin:12px auto;"></div>
        <div style="font-family:sans-serif; font-weight:bold;">Table ${n}</div>
        <div style="font-size:11px; color:#666; word-break:break-all;">${baseUrl}/table/${n}</div>
      </div>`).join("");
    w.document.write(`<html><head><title>QR Codes Mac Bouffe</title><script src="https://cdn.jsdelivr.net/npm/qrcode@1/build/qrcode.min.js"><\/script></head><body style="font-family:sans-serif; background:#eee; padding:10px;">${cards}<script>
      Array.from({length: ${qrCount}}, (_,i)=>i+1).forEach(n=>{ QRCode.toCanvas(document.getElementById('qr-'+n), '${baseUrl}/table/'+n, {width:160}); });
      setTimeout(()=>window.print(), 800);
    <\/script></body></html>`);
    w.document.close();
  };
  const fmtAgo = (ts) => {
    const m = Math.floor((now - ts) / 6e4);
    if (m < 1) return "à l'instant";
    if (m < 60) return `il y a ${m} min`;
    return `il y a ${Math.floor(m / 60)}h`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-charcoal text-cream pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "border-b border-yellow/40 px-5 py-4 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-yellow", children: "MAC BOUFFE — RÉCEPTION" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 text-sm font-ui uppercase", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" }),
          " En direct"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-cream/70 font-body", children: new Date(now).toLocaleString("fr-FR") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => location.reload(), className: "inline-flex items-center gap-1 text-cream/80 hover:text-yellow text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14 }),
          " Quitter"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: alert && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      y: -60
    }, animate: {
      y: 0
    }, exit: {
      y: -60
    }, className: "bg-red text-white text-center py-3 font-ui font-bold uppercase", children: [
      "Nouvelle commande — Table ",
      alert.tableNumber
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-5 py-6 grid sm:grid-cols-3 gap-4", children: [{
      Icon: ShoppingBag,
      label: "Commandes aujourd'hui",
      value: todayOrders.length
    }, {
      Icon: TrendingUp,
      label: "Chiffre du jour",
      value: `${formatFCFA(todayRevenue)} FCFA`
    }, {
      Icon: Flame,
      label: "Plat le plus commandé",
      value: topItem
    }].map(({
      Icon,
      label,
      value
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-yellow text-charcoal flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-ui uppercase text-cream/70", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl text-yellow", children: value })
      ] })
    ] }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-yellow mb-4", children: "COMMANDES EN COURS" }),
      active.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-cream/60 font-body py-10 text-center", children: "Aucune commande active." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: active.map((o) => {
        const s = STATUS_INFO[o.status];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, initial: {
          opacity: 0,
          scale: 0.9
        }, animate: {
          opacity: 1,
          scale: 1
        }, exit: {
          opacity: 0,
          scale: 0.9
        }, className: "bg-card rounded-2xl p-5 border-l-4 border-yellow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bg-yellow text-charcoal font-display text-lg px-3 py-1 rounded-full", children: [
              "TABLE ",
              o.tableNumber
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs font-ui uppercase", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2 h-2 rounded-full ${s.dot}` }),
              " ",
              s.label
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 font-ui font-bold text-cream", children: o.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-cream/60 font-body", children: fmtAgo(o.timestamp) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 text-sm space-y-0.5", children: o.items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-cream/90 font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              i.name,
              " x",
              i.qty
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatFCFA(i.qty * i.price) })
          ] }, i.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 pt-2 border-t border-yellow/20 flex justify-between font-ui font-bold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "uppercase text-cream/70 text-sm", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-yellow text-2xl", children: [
              formatFCFA(o.total),
              " FCFA"
            ] })
          ] }),
          s.next && s.NextIcon && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => updateOrderStatus(o.id, s.next), className: "mt-3 w-full h-10 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase inline-flex items-center justify-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(s.NextIcon, { size: 16 }),
            " ",
            s.nextLabel
          ] })
        ] }, o.id);
      }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-5 mt-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl text-yellow mb-4", children: "QR CODES TABLES" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 flex flex-wrap items-end gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "font-body text-cream/90", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs font-ui uppercase text-cream/70 mb-1", children: "Nombre de tables" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", min: 1, max: 50, value: qrCount, onChange: (e) => setQrCount(Math.min(50, Math.max(1, Number(e.target.value)))), className: "bg-charcoal border border-yellow/40 rounded-xl px-3 h-10 w-32 text-cream outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: printQRs, className: "bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-10 rounded-full inline-flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 16 }),
          " Imprimer tout"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3", children: Array.from({
        length: Math.min(qrCount, 8)
      }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-cream rounded-2xl p-3 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(QRCodeSVG, { value: `${typeof window !== "undefined" ? window.location.origin : ""}/table/${n}`, size: 120, className: "mx-auto" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 font-ui font-bold uppercase text-charcoal text-sm", children: [
          "Table ",
          n
        ] })
      ] }, n)) })
    ] })
  ] });
}
export {
  ReceptionPage as component
};
