import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CEYfpr5O.mjs";
import { S as SauceSplash } from "./router-j5s055px.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { Z as ZoomIn, X, o as ChevronLeft, p as ChevronRight } from "../_libs/lucide-react.mjs";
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
const PHOTOS = [{
  id: "1",
  tag: "Burgers",
  src: "photo-1568901346375-23c9450c58cd"
}, {
  id: "2",
  tag: "Burgers",
  src: "photo-1550547660-d9450f859349"
}, {
  id: "3",
  tag: "Frites",
  src: "photo-1573080496219-bb080dd4f877"
}, {
  id: "4",
  tag: "Frites",
  src: "photo-1639024471283-03518883512d"
}, {
  id: "5",
  tag: "Box Meals",
  src: "photo-1586816001966-79b736744398"
}, {
  id: "6",
  tag: "Box Meals",
  src: "photo-1561758033-d89a9ad46330"
}, {
  id: "7",
  tag: "Burgers",
  src: "photo-1572802419224-296b0aeee0d9"
}, {
  id: "8",
  tag: "Ambiance",
  src: "photo-1517248135467-4c7edcad34c4"
}, {
  id: "9",
  tag: "Burgers",
  src: "photo-1565299624946-b28f40a0ae38"
}, {
  id: "10",
  tag: "Ambiance",
  src: "photo-1559329007-40df8a9345d8"
}, {
  id: "11",
  tag: "Frites",
  src: "photo-1576107232684-1279f390859f"
}, {
  id: "12",
  tag: "Burgers",
  src: "photo-1606755962773-d324e0a13086"
}];
const TAGS = ["Tout", "Burgers", "Frites", "Box Meals", "Ambiance"];
function GalleryPage() {
  const [active, setActive] = reactExports.useState("Tout");
  const [lightIdx, setLightIdx] = reactExports.useState(null);
  const filtered = PHOTOS.filter((p) => active === "Tout" || p.tag === active);
  const close = () => setLightIdx(null);
  const next = () => setLightIdx((i) => i === null ? null : (i + 1) % filtered.length);
  const prev = () => setLightIdx((i) => i === null ? null : (i - 1 + filtered.length) % filtered.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-28 pb-14 px-4 overflow-hidden text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SauceSplash, { className: "absolute -top-10 left-1/2 -translate-x-1/2 opacity-20", size: 500 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "relative font-display text-yellow", style: {
        fontSize: "clamp(3rem,10vw,8rem)"
      }, children: [
        "LA GALERIE ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-cream", children: "FOODPORN" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl flex flex-wrap justify-center gap-2", children: TAGS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActive(t), className: `px-5 h-10 rounded-full font-ui font-bold uppercase text-sm transition ${active === t ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream hover:border-yellow"}`, children: t }, t)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-4 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl columns-2 md:columns-3 gap-4 space-y-4", children: filtered.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.button, { layout: true, initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, onClick: () => setLightIdx(i), className: "group relative block w-full overflow-hidden rounded-2xl break-inside-avoid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://images.unsplash.com/${p.src}?auto=format&fit=crop&w=800&q=80`, alt: "", loading: "lazy", className: "w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ZoomIn, { className: "text-yellow opacity-0 group-hover:opacity-100 transition", size: 32 }) })
    ] }, p.id)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: lightIdx !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, className: "fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4", onClick: close, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: close, className: "absolute top-4 right-4 text-cream p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 28 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        prev();
      }, className: "absolute left-4 top-1/2 -translate-y-1/2 text-cream p-3 bg-charcoal/60 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 28 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: (e) => {
        e.stopPropagation();
        next();
      }, className: "absolute right-4 top-1/2 -translate-y-1/2 text-cream p-3 bg-charcoal/60 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 28 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { initial: {
        scale: 0.9,
        opacity: 0
      }, animate: {
        scale: 1,
        opacity: 1
      }, src: `https://images.unsplash.com/${filtered[lightIdx].src}?auto=format&fit=crop&w=1600&q=85`, alt: "", className: "max-h-[88vh] max-w-[92vw] rounded-2xl object-contain", onClick: (e) => e.stopPropagation() }, filtered[lightIdx].id)
    ] }) })
  ] });
}
export {
  GalleryPage as component
};
