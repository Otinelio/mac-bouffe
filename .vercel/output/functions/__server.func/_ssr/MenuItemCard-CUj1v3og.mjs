import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { a as useCart, f as formatFCFA } from "./router-j5s055px.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { y as Zap, l as Flame, d as Plus } from "../_libs/lucide-react.mjs";
function MenuItemCard({ item }) {
  const { add, setOpen } = useCart();
  const isUnavailable = item.available === false;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-50px" },
      whileHover: { scale: 1.04, boxShadow: "0 8px 32px rgba(244,196,0,0.25)" },
      transition: { duration: 0.35 },
      className: "bg-card rounded-2xl overflow-hidden flex flex-col relative",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-[4/3] overflow-hidden bg-charcoal", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.image,
              alt: item.name,
              loading: "lazy",
              className: "w-full h-full object-cover"
            }
          ),
          item.badges?.[0] && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full font-ui font-bold uppercase text-xs ${item.badges[0] === "Nouveau" ? "bg-yellow text-charcoal" : "bg-red text-white"}`, children: [
            item.badges[0] === "Nouveau" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 12 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { size: 12 }),
            item.badges[0]
          ] }),
          isUnavailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/70 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-red", children: "ÉPUISÉ" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col gap-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui font-bold text-lg text-cream leading-tight", children: item.name }),
          item.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body line-clamp-2", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: item.badges?.slice(1).map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full bg-charcoal border border-yellow/30 text-cream/90 font-ui text-xs uppercase", children: b }, b)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto flex items-center justify-between pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display text-yellow text-3xl leading-none", children: [
              formatFCFA(item.price),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-cream/70 ml-1", children: "FCFA" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.button,
              {
                whileTap: { scale: 0.9 },
                disabled: isUnavailable,
                onClick: () => {
                  add(item);
                  setOpen(true);
                },
                className: "inline-flex items-center gap-1 bg-yellow text-charcoal font-ui font-bold uppercase text-sm px-4 h-10 rounded-full disabled:opacity-40",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
                  " Ajouter"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  MenuItemCard as M
};
