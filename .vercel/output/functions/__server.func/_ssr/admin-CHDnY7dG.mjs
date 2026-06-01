import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PinGate } from "./PinGate-CRUXD22q.mjs";
import { l as loadMenu, C as CATEGORIES, D as DEFAULT_MENU, s as saveMenu } from "./menu-data-GuW0uyWL.mjs";
import { g as getConfig, f as formatFCFA, l as loadOrders, s as setConfig, D as DEFAULT_CONFIG } from "./router-j5s055px.mjs";
import { q as ListChecks, r as FileText, s as LayoutDashboard, t as Settings, L as LogOut, d as Plus, T as Trash2 } from "../_libs/lucide-react.mjs";
import { R as ResponsiveContainer, B as BarChart, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, C as Cell, A as AreaChart, b as Area } from "../_libs/recharts.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
import "../_libs/es-toolkit.mjs";
import "../_libs/clsx.mjs";
import "../_libs/reselect.mjs";
import "../_libs/react-is.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/reduxjs__toolkit.mjs";
import "../_libs/redux.mjs";
import "../_libs/immer.mjs";
import "../_libs/redux-thunk.mjs";
import "../_libs/react-redux.mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
function AdminPage() {
  const [auth, setAuth] = reactExports.useState(false);
  return auth ? /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDash, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(PinGate, { correctPin: getConfig().adminPin, title: "Accès Admin", onSuccess: () => setAuth(true) });
}
function AdminDash() {
  const [tab, setTab] = reactExports.useState("menu");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-charcoal text-cream flex", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hidden md:flex flex-col w-60 bg-card border-r border-yellow/30 p-5 gap-2 sticky top-0 h-screen", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-yellow text-2xl mb-4", children: "ADMIN" }),
      [{
        id: "menu",
        label: "Menu",
        Icon: ListChecks
      }, {
        id: "orders",
        label: "Commandes",
        Icon: FileText
      }, {
        id: "analytics",
        label: "Analytics",
        Icon: LayoutDashboard
      }, {
        id: "settings",
        label: "Paramètres",
        Icon: Settings
      }].map(({
        id,
        label,
        Icon
      }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab(id), className: `text-left px-4 h-11 rounded-2xl font-ui uppercase text-sm inline-flex items-center gap-2 ${tab === id ? "bg-yellow text-charcoal" : "text-cream hover:bg-charcoal"}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16 }),
        " ",
        label
      ] }, id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => location.reload(), className: "mt-auto text-cream/70 inline-flex items-center gap-1 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 14 }),
        " Quitter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 p-5 md:p-8 max-w-full overflow-x-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden flex gap-2 mb-5 overflow-x-auto", children: ["menu", "orders", "analytics", "settings"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t), className: `px-4 h-9 rounded-full font-ui uppercase text-xs whitespace-nowrap ${tab === t ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream"}`, children: t }, t)) }),
      tab === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuAdmin, {}),
      tab === "orders" && /* @__PURE__ */ jsxRuntimeExports.jsx(OrdersAdmin, {}),
      tab === "analytics" && /* @__PURE__ */ jsxRuntimeExports.jsx(Analytics, {}),
      tab === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsAdmin, {})
    ] })
  ] });
}
function MenuAdmin() {
  const [items, setItems] = reactExports.useState(loadMenu());
  const [editing, setEditing] = reactExports.useState(null);
  const update = (next) => {
    setItems(next);
    saveMenu(next);
  };
  const toggle = (id) => update(items.map((i) => i.id === id ? {
    ...i,
    available: i.available === false ? true : false
  } : i));
  const del = (id) => {
    if (confirm("Supprimer cet article ?")) update(items.filter((i) => i.id !== id));
  };
  const save = (it) => {
    const exists = items.some((i) => i.id === it.id);
    update(exists ? items.map((i) => i.id === it.id ? it : i) : [...items, it]);
    setEditing(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-yellow", children: "GESTION DU MENU" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing({
        id: `n-${Date.now()}`,
        name: "",
        description: "",
        price: 0,
        category: "Burgers",
        image: "",
        available: true
      }), className: "bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-10 rounded-full inline-flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
        " Ajouter"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-ui uppercase text-cream/70 text-sm mb-2", children: c }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-3", children: items.filter((i) => i.category === c).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-4 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: i.image, alt: "", className: "w-14 h-14 rounded-xl object-cover" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui font-bold text-cream truncate", children: i.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-yellow font-display text-xl", children: [
            formatFCFA(i.price),
            " FCFA"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => toggle(i.id), className: "inline-flex items-center gap-1 text-xs font-ui uppercase", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2 h-2 rounded-full ${i.available === false ? "bg-red" : "bg-green-500"}` }),
          i.available === false ? "Épuisé" : "Dispo"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(i), className: "text-cream/70 hover:text-yellow text-xs font-ui uppercase", children: "Éditer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => del(i.id), className: "text-red", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }) })
      ] }, i.id)) })
    ] }, c)) }),
    editing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4", onClick: () => setEditing(null), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { onClick: (e) => e.stopPropagation(), className: "bg-card rounded-2xl p-6 w-full max-w-md space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-yellow", children: "Éditer l'article" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "Nom", value: editing.name, onChange: (e) => setEditing({
        ...editing,
        name: e.target.value
      }), className: "w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Description", value: editing.description, onChange: (e) => setEditing({
        ...editing,
        description: e.target.value
      }), rows: 3, className: "w-full bg-charcoal border border-yellow/30 rounded-xl px-3 py-2 text-cream outline-none resize-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", placeholder: "Prix", value: editing.price, onChange: (e) => setEditing({
        ...editing,
        price: Number(e.target.value)
      }), className: "w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: editing.category, onChange: (e) => setEditing({
        ...editing,
        category: e.target.value
      }), className: "w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { className: "bg-charcoal", children: c }, c)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { placeholder: "URL image", value: editing.image, onChange: (e) => setEditing({
        ...editing,
        image: e.target.value
      }), className: "w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(null), className: "flex-1 h-11 rounded-full border border-cream/40 text-cream font-ui uppercase", children: "Annuler" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => save(editing), className: "flex-1 h-11 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase", children: "Enregistrer" })
      ] })
    ] }) })
  ] });
}
function OrdersAdmin() {
  const [date, setDate] = reactExports.useState("");
  const [orders, setOrders] = reactExports.useState(loadOrders());
  reactExports.useEffect(() => {
    const r = () => setOrders(loadOrders());
    window.addEventListener("macbouffe:orders", r);
    return () => window.removeEventListener("macbouffe:orders", r);
  }, []);
  const filtered = date ? orders.filter((o) => new Date(o.timestamp).toISOString().slice(0, 10) === date) : orders;
  const exportTxt = () => {
    const txt = filtered.map((o) => `[${new Date(o.timestamp).toLocaleString("fr-FR")}] Table ${o.tableNumber} - ${o.customerName}
${o.items.map((i) => `  ${i.name} x${i.qty}`).join("\n")}
Total: ${o.total} FCFA — Status: ${o.status}
`).join("\n");
    const blob = new Blob([txt], {
      type: "text/plain"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "commandes.txt";
    a.click();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 items-end justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-yellow", children: "HISTORIQUE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "date", value: date, onChange: (e) => setDate(e.target.value), className: "bg-card border border-yellow/30 rounded-xl px-3 h-10 text-cream outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: exportTxt, className: "bg-yellow text-charcoal font-ui font-bold uppercase px-4 h-10 rounded-full inline-flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 16 }),
          " Export"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "text-cream/70 font-ui uppercase text-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Client" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Articles" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right p-3", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Heure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left p-3", children: "Statut" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        filtered.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-yellow/10 text-cream font-body", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 font-display text-yellow", children: o.tableNumber }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3", children: o.customerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-xs", children: o.items.map((i) => `${i.name} x${i.qty}`).join(", ") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-right font-ui font-bold text-yellow", children: formatFCFA(o.total) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-xs text-cream/70", children: new Date(o.timestamp).toLocaleString("fr-FR") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "p-3 text-xs", children: o.status })
        ] }, o.id)),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "text-center p-10 text-cream/60", children: "Aucune commande." }) })
      ] })
    ] }) })
  ] });
}
function Analytics() {
  const orders = loadOrders();
  const topItems = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    orders.forEach((o) => o.items.forEach((i) => m.set(i.name, (m.get(i.name) || 0) + i.qty)));
    return Array.from(m.entries()).map(([name, qty]) => ({
      name,
      qty
    })).sort((a, b) => b.qty - a.qty).slice(0, 8);
  }, [orders]);
  const revenue7d = reactExports.useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() - i);
      d.setHours(0, 0, 0, 0);
      const end = d.getTime() + 864e5;
      const total = orders.filter((o) => o.timestamp >= d.getTime() && o.timestamp < end).reduce((s, o) => s + o.total, 0);
      days.push({
        day: d.toLocaleDateString("fr-FR", {
          weekday: "short"
        }),
        total
      });
    }
    return days;
  }, [orders]);
  const heatmap = reactExports.useMemo(() => {
    const h = Array.from({
      length: 24
    }, (_, hour) => ({
      hour: `${hour}h`,
      count: 0
    }));
    orders.forEach((o) => {
      h[new Date(o.timestamp).getHours()].count++;
    });
    return h.slice(10, 23);
  }, [orders]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-yellow mb-6", children: "ANALYTICS" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui uppercase text-cream/80 text-sm mb-3", children: "Top articles" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
          width: "100%",
          height: 280
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data: topItems, layout: "vertical", margin: {
          left: 30
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { type: "number", stroke: "#BDB0A0", fontSize: 11 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { type: "category", dataKey: "name", stroke: "#BDB0A0", fontSize: 11, width: 120 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "#1A1A1A",
            border: "1px solid #F4C400",
            borderRadius: 12,
            color: "#FFF5E6"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "qty", radius: 6, children: topItems.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: i % 2 ? "#D62828" : "#F4C400" }, i)) })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui uppercase text-cream/80 text-sm mb-3", children: "Chiffre 7 jours" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
          width: "100%",
          height: 280
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AreaChart, { data: revenue7d, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "g", x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#F4C400", stopOpacity: 0.8 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#F4C400", stopOpacity: 0.05 })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "day", stroke: "#BDB0A0", fontSize: 11 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { stroke: "#BDB0A0", fontSize: 11 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: {
            background: "#1A1A1A",
            border: "1px solid #F4C400",
            borderRadius: 12,
            color: "#FFF5E6"
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Area, { type: "monotone", dataKey: "total", stroke: "#F4C400", strokeWidth: 3, fill: "url(#g)" })
        ] }) }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui uppercase text-cream/80 text-sm mb-3", children: "Heures de pointe" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 items-end h-32", children: heatmap.map((h) => {
          const max = Math.max(1, ...heatmap.map((x) => x.count));
          const pct = h.count / max * 100;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full rounded-t-lg", style: {
              height: `${pct || 4}%`,
              background: h.count > max * 0.6 ? "#D62828" : "#F4C400"
            } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-cream/60 font-ui", children: h.hour })
          ] }, h.hour);
        }) })
      ] })
    ] })
  ] });
}
function SettingsAdmin() {
  const [cfg, setLocal] = reactExports.useState(getConfig());
  const [saved, setSaved] = reactExports.useState(false);
  const [items] = reactExports.useState(loadMenu());
  const [promo, setPromo] = reactExports.useState({
    itemId: items[0]?.id || "",
    price: 0
  });
  const save = () => {
    setConfig(cfg);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };
  const reset = () => {
    setLocal(DEFAULT_CONFIG);
    setConfig(DEFAULT_CONFIG);
  };
  const Field = ({
    label,
    k
  }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs font-ui uppercase text-cream/70 mb-1", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: cfg[k], onChange: (e) => setLocal({
      ...cfg,
      [k]: e.target.value
    }), className: "w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-yellow mb-6", children: "PARAMÈTRES" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui uppercase text-cream/80 text-sm", children: "Identité" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Nom du restaurant", k: "restaurantName" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Tagline", k: "tagline" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Adresse", k: "address" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Téléphone", k: "phone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Numéro WhatsApp (avec +)", k: "whatsappNumber" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui uppercase text-cream/80 text-sm", children: "Sécurité" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "PIN Réception (4 chiffres)", k: "receptionPin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "PIN Admin (4 chiffres)", k: "adminPin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui uppercase text-cream/80 text-sm pt-3", children: "Réseaux" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Instagram", k: "instagram" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Facebook", k: "facebook" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "TikTok", k: "tiktok" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-5 space-y-3 md:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui uppercase text-cream/80 text-sm", children: "Offre du jour" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: promo.itemId, onChange: (e) => setPromo({
            ...promo,
            itemId: e.target.value
          }), className: "bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none", children: items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: i.id, className: "bg-charcoal", children: i.name }, i.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", placeholder: "Prix promo", value: promo.price, onChange: (e) => setPromo({
            ...promo,
            price: Number(e.target.value)
          }), className: "bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-cream/60 font-body", children: "L'offre s'affiche automatiquement sur la home entre 12h–14h et 18h–21h." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "bg-yellow text-charcoal font-ui font-bold uppercase px-6 h-11 rounded-full", children: "Enregistrer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: reset, className: "border border-cream/40 text-cream font-ui uppercase px-6 h-11 rounded-full", children: "Réinitialiser" }),
      saved && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "self-center text-green-400 font-ui uppercase text-sm", children: "Enregistré" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-xs text-cream/50 font-body", children: [
      DEFAULT_MENU.length,
      " articles dans le menu par défaut."
    ] })
  ] });
}
export {
  AdminPage as component
};
