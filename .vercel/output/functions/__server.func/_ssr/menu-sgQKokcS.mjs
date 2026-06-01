import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CEYfpr5O.mjs";
import { M as MenuItemCard } from "./MenuItemCard-CUj1v3og.mjs";
import { l as loadMenu, C as CATEGORIES } from "./menu-data-GuW0uyWL.mjs";
import { a as useCart, f as formatFCFA } from "./router-j5s055px.mjs";
import { S as ShoppingCart } from "../_libs/lucide-react.mjs";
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
function MenuPage() {
  const [active, setActive] = reactExports.useState("Burgers");
  const [items, setItems] = reactExports.useState(loadMenu());
  const {
    count,
    total,
    setOpen
  } = useCart();
  reactExports.useEffect(() => {
    const r = () => setItems(loadMenu());
    window.addEventListener("macbouffe:menu", r);
    return () => window.removeEventListener("macbouffe:menu", r);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "stripe-yellow text-cream pt-28 pb-14 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-cream", style: {
        fontSize: "clamp(4rem,10vw,8rem)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow", children: "LE" }),
        " MENU"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-cream/80 mt-3", children: "Commandez en salle, à emporter ou en livraison." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-16 z-30 bg-charcoal/95 backdrop-blur border-b border-yellow/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl px-4 py-3 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 min-w-max", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActive(c), className: `px-5 h-10 rounded-full font-ui font-bold uppercase text-sm whitespace-nowrap transition ${active === c ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream hover:border-yellow"}`, children: c }, c)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl text-yellow mb-6", children: active }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: items.filter((i) => i.category === active).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item: i }, i.id)) })
    ] }) }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpen(true), className: "md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-yellow text-charcoal font-ui font-bold uppercase rounded-full px-6 h-12 inline-flex items-center gap-2 shadow-xl shadow-yellow/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 18 }),
      " Commander (",
      count,
      ") — ",
      formatFCFA(total),
      " FCFA"
    ] })
  ] });
}
export {
  MenuPage as component
};
