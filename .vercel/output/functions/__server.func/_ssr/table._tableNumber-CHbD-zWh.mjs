import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useParams } from "../_libs/tanstack__react-router.mjs";
import { a as useCart, l as loadOrders, f as formatFCFA, B as BurgerIcon, c as createOrder } from "./router-j5s055px.mjs";
import { l as loadMenu, C as CATEGORIES } from "./menu-data-GuW0uyWL.mjs";
import { M as MenuItemCard } from "./MenuItemCard-CUj1v3og.mjs";
import { C as Check, S as ShoppingCart } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
function TablePage() {
  const {
    tableNumber
  } = useParams({
    from: "/table/$tableNumber"
  });
  const [active, setActive] = reactExports.useState("Burgers");
  const [items, setItems] = reactExports.useState(loadMenu());
  const {
    lines,
    total,
    count,
    clear,
    setQty,
    remove
  } = useCart();
  const [name, setName] = reactExports.useState("");
  const [order, setOrder] = reactExports.useState(null);
  reactExports.useEffect(() => {
    const r = () => setItems(loadMenu());
    window.addEventListener("macbouffe:menu", r);
    return () => window.removeEventListener("macbouffe:menu", r);
  }, []);
  reactExports.useEffect(() => {
    if (!order) return;
    const t = setInterval(() => {
      const found = loadOrders().find((o) => o.id === order.id);
      if (found) setOrder(found);
    }, 3e3);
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
      Pending: {
        label: "En attente",
        color: "bg-orange-500"
      },
      Confirmed: {
        label: "Confirmée",
        color: "bg-blue-500"
      },
      Ready: {
        label: "Prête",
        color: "bg-green-500"
      },
      Served: {
        label: "Servie",
        color: "bg-gray-500"
      }
    };
    const s = statusMap[order.status];
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-charcoal flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-8 max-w-md w-full text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-20 h-20 rounded-full bg-yellow text-charcoal flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 42, strokeWidth: 3 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-yellow", children: "COMMANDE ENVOYÉE !" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-cream/80 mt-2", children: "Notre équipe confirme votre commande dans un instant." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal border border-yellow/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2.5 h-2.5 rounded-full ${s.color}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui uppercase text-cream text-sm", children: s.label })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 text-left bg-charcoal rounded-2xl p-4 border border-yellow/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-ui uppercase text-xs text-cream/70 mb-2", children: [
          "Table ",
          order.tableNumber,
          " — ",
          order.customerName
        ] }),
        order.items.map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-cream font-body text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            i.name,
            " x",
            i.qty
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            formatFCFA(i.qty * i.price),
            " FCFA"
          ] })
        ] }, i.id)),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-yellow/20 mt-2 pt-2 flex justify-between font-ui font-bold text-yellow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "TOTAL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display", children: [
            formatFCFA(order.total),
            " FCFA"
          ] })
        ] })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-charcoal pb-32", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-charcoal border-b border-yellow/40 px-4 py-4 flex items-center justify-between sticky top-0 z-30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-yellow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(BurgerIcon, { size: 26 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl", children: "MAC BOUFFE" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bg-red text-white font-ui font-bold uppercase px-4 py-1.5 rounded-full text-sm", children: [
        "Table ",
        tableNumber
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4 overflow-x-auto sticky top-[68px] z-20 bg-charcoal/95 backdrop-blur border-b border-yellow/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 min-w-max", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActive(c), className: `px-5 h-10 rounded-full font-ui font-bold uppercase text-sm whitespace-nowrap ${active === c ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream"}`, children: c }, c)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-4 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: items.filter((i) => i.category === active).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item: i }, i.id)) }) }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      y: 100
    }, animate: {
      y: 0
    }, className: "fixed bottom-0 left-0 right-0 z-40 glass border-t border-yellow/30 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Votre prénom (pour la cuisine)", className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-11 text-cream outline-none focus:border-yellow" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-32 overflow-y-auto space-y-1", children: lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-cream font-body truncate", children: l.item.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(l.item.id, l.qty - 1), className: "w-6 h-6 rounded-full bg-charcoal border border-yellow/40 text-yellow", children: "−" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cream w-4 text-center", children: l.qty }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(l.item.id, l.qty + 1), className: "w-6 h-6 rounded-full bg-yellow text-charcoal", children: "+" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(l.item.id), className: "text-red text-xs ml-1", children: "X" })
      ] }, l.item.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: submit, disabled: !name.trim(), className: "w-full h-12 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase inline-flex items-center justify-center gap-2 disabled:opacity-50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18 }),
        " ",
        count,
        " articles — ",
        formatFCFA(total),
        " FCFA — Envoyer"
      ] })
    ] }) })
  ] });
}
export {
  TablePage as component
};
