import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CEYfpr5O.mjs";
import { S as SauceSplash } from "./router-j5s055px.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { l as Flame, v as Leaf, H as Heart, w as Star } from "../_libs/lucide-react.mjs";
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
const TIMELINE = [{
  year: "2021",
  title: "L'idée",
  text: "Trois amis passionnés de street food décident d'ouvrir un spot."
}, {
  year: "2022",
  title: "Premier comptoir",
  text: "Ouverture du tout premier Mac Bouffe à Dakar."
}, {
  year: "2023",
  title: "1000ème burger",
  text: "On dépasse les 1000 burgers vendus en un mois."
}, {
  year: "2025",
  title: "Le mouvement",
  text: "Mac Bouffe devient une référence du smash burger au Sénégal."
}];
function AboutPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-28 pb-16 px-4 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SauceSplash, { color: "#F4C400", className: "absolute -top-10 -left-20 opacity-20", size: 480 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-yellow", style: {
            fontSize: "clamp(3.5rem,9vw,7rem)"
          }, children: "NOTRE HISTOIRE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 font-body text-cream/90 text-lg max-w-xl", children: "Mac Bouffe est né d'une obsession : faire le meilleur burger possible. Pas de chichi. De la viande fraîche, des buns moelleux, des sauces maison et beaucoup d'amour." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { initial: {
          opacity: 0,
          scale: 0.9
        }, whileInView: {
          opacity: 1,
          scale: 1
        }, viewport: {
          once: true
        }, src: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1200&q=80", alt: "Assemblage burger", className: "rounded-2xl object-cover w-full h-[460px]", loading: "lazy" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-5xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl text-cream text-center mb-12", children: "NOTRE PARCOURS" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: TIMELINE.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: i % 2 ? 30 : -30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, className: "flex gap-5 bg-card rounded-2xl p-5 border-l-4 border-yellow", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl text-yellow w-24", children: t.year }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui font-bold uppercase text-cream text-lg", children: t.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mt-1", children: t.text })
        ] })
      ] }, t.year)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl grid md:grid-cols-3 gap-6", children: [{
      Icon: Flame,
      title: "Toujours chaud",
      text: "Servi à la minute, jamais sous la lampe."
    }, {
      Icon: Leaf,
      title: "Ingrédients frais",
      text: "Buns briochés du jour, viande fraîche locale."
    }, {
      Icon: Heart,
      title: "Fait avec passion",
      text: "Chaque burger est une œuvre."
    }].map(({
      Icon,
      title,
      text
    }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, className: "bg-card rounded-2xl p-7 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-16 h-16 rounded-full bg-yellow text-charcoal flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 28 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui font-bold uppercase text-cream text-xl", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-body mt-2", children: text })
    ] }, title)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl text-cream text-center mb-10", children: "L'ÉQUIPE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 gap-6", children: [{
        name: "Cheikh Diallo",
        role: "Co-fondateur & Chef",
        img: "photo-1583394293214-28ded15ee548"
      }, {
        name: "Aminata Sow",
        role: "Co-fondatrice",
        img: "photo-1438761681033-6461ffad8d80"
      }, {
        name: "Khadim Ndiaye",
        role: "Chef de cuisine",
        img: "photo-1577219491135-ce391730fb2c"
      }].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: `https://images.unsplash.com/${m.img}?auto=format&fit=crop&w=600&q=80`, alt: m.name, className: "w-full h-72 object-cover", loading: "lazy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui font-bold uppercase text-cream text-lg", children: m.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-yellow font-body text-sm flex items-center gap-1 mt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 12, fill: "#F4C400" }),
            " ",
            m.role
          ] })
        ] })
      ] }, m.name)) })
    ] }) })
  ] });
}
export {
  AboutPage as component
};
