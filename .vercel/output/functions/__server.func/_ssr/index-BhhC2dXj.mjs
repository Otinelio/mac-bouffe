import { j as jsxRuntimeExports, r as reactExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-CEYfpr5O.mjs";
import { S as SauceSplash } from "./router-j5s055px.mjs";
import { M as MenuItemCard } from "./MenuItemCard-CUj1v3og.mjs";
import { D as DEFAULT_MENU } from "./menu-data-GuW0uyWL.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { p as ChevronRight, x as ChevronDown, l as Flame, i as Clock, w as Star, e as Truck, A as ArrowRight } from "../_libs/lucide-react.mjs";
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
const TAGLINE = "Burgers, frites & box meals qui font fondre";
function useTypewriter(text, speed = 35) {
  const [i, setI] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (i >= text.length) return;
    const t = setTimeout(() => setI(i + 1), speed);
    return () => clearTimeout(t);
  }, [i, text, speed]);
  return text.slice(0, i);
}
function CountUp({
  to,
  suffix = "",
  duration = 1500
}) {
  const [v, setV] = reactExports.useState(0);
  const [started, setStarted] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.span, { onViewportEnter: () => {
    if (started) return;
    setStarted(true);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, viewport: {
    once: true
  }, children: [
    v,
    suffix
  ] });
}
function PromoCountdown() {
  const [now, setNow] = reactExports.useState(/* @__PURE__ */ new Date());
  reactExports.useEffect(() => {
    const t = setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
    return () => clearInterval(t);
  }, []);
  const h = now.getHours();
  const inLunch = h >= 12 && h < 14;
  const inDinner = h >= 18 && h < 21;
  if (!inLunch && !inDinner) return null;
  const end = new Date(now);
  end.setMinutes(0, 0, 0);
  end.setHours(inLunch ? 14 : 21);
  const diff = Math.max(0, end.getTime() - now.getTime());
  const hh = String(Math.floor(diff / 36e5)).padStart(2, "0");
  const mm = String(Math.floor(diff % 36e5 / 6e4)).padStart(2, "0");
  const ss = String(Math.floor(diff % 6e4 / 1e3)).padStart(2, "0");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "stripe-red text-white py-6 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-4 justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl", children: "OFFRE DU JOUR" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui uppercase text-lg", children: "Box Smash —  4 000 FCFA au lieu de 4 500" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 font-display text-2xl bg-black/30 px-4 py-2 rounded-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 20 }),
      " ",
      hh,
      ":",
      mm,
      ":",
      ss
    ] })
  ] }) });
}
const TESTIMONIALS = [{
  name: "Awa D.",
  text: "Le Smash Double est juste incroyable, fromage qui coule, viande juteuse. Mon préféré.",
  date: "Il y a 2 jours"
}, {
  name: "Moussa K.",
  text: "Service rapide, frites chargées au top, l'ambiance est dingue.",
  date: "La semaine dernière"
}, {
  name: "Fatou S.",
  text: "Mac Crispy + Ranch = combo parfait. Je commande chaque vendredi.",
  date: "Il y a 5 jours"
}, {
  name: "Ibrahima B.",
  text: "Box Family pour 4, tout le monde s'est régalé. Merci Mac Bouffe !",
  date: "Il y a 1 semaine"
}];
function HomePage() {
  const typed = useTypewriter(TAGLINE);
  const signatures = DEFAULT_MENU.filter((i) => ["smash-double", "mac-crispy", "box-classic"].includes(i.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-screen flex items-center justify-center overflow-hidden text-cream", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1920&q=80", alt: "", className: "w-full h-full object-cover scale-110" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-charcoal" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SauceSplash, { color: "#F4C400", size: 520, className: "absolute -top-10 -left-20 opacity-30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SauceSplash, { color: "#D62828", size: 420, className: "absolute bottom-10 -right-10 opacity-30", delay: 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-4 max-w-5xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.span, { initial: {
          scale: 0
        }, animate: {
          scale: 1
        }, transition: {
          delay: 0.2
        }, className: "inline-block bg-red text-white font-ui uppercase tracking-widest text-sm px-5 py-2 rounded-full mb-6", children: "Street Food" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display leading-[0.9]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-cream", style: {
            fontSize: "clamp(4rem, 12vw, 9rem)"
          }, children: "MAC BOUFFE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-yellow mt-2", style: {
            fontSize: "clamp(2rem, 6vw, 4.5rem)"
          }, children: "Le goût de la rue" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-6 font-body text-cream/90 text-lg sm:text-xl min-h-[28px]", children: [
          typed,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow animate-pulse", children: "|" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/menu", className: "bg-yellow text-charcoal font-ui font-bold uppercase px-7 h-12 rounded-full inline-flex items-center gap-1 active:scale-95 transition", children: [
            "Commander maintenant ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "border-2 border-cream text-cream font-ui font-bold uppercase px-7 h-12 rounded-full inline-flex items-center active:scale-95 transition", children: "Voir le menu" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
        y: [0, 8, 0]
      }, transition: {
        duration: 1.6,
        repeat: Infinity
      }, className: "absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/70", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 28 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 px-4 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-4", children: [{
      icon: Flame,
      title: "Smash Burgers",
      sub: "Cuits à la plancha 220°C"
    }, {
      icon: Clock,
      title: "Prêt en 8 min",
      sub: "Commande express"
    }, {
      icon: Star,
      title: "4.9 / 5",
      sub: "1 200+ avis clients"
    }, {
      icon: Truck,
      title: "Livraison",
      sub: "En moins de 30 min"
    }].map(({
      icon: Icon,
      title,
      sub
    }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i * 0.08
    }, className: "bg-card border-t-4 border-yellow rounded-2xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "text-yellow mb-3", size: 28 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui font-bold uppercase text-cream", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground font-body", children: sub })
    ] }, title)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-5xl sm:text-6xl text-cream", children: "NOS INCONTOURNABLES" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-3 w-20 h-1 rounded-full bg-yellow" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: signatures.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItemCard, { item: it }, it.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/menu", className: "inline-flex items-center gap-1 text-yellow font-ui font-bold uppercase hover:gap-2 transition-all", children: [
        "Voir tout le menu ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 18 })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PromoCountdown, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-charcoal", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-5xl text-cream", children: "CE QU'ILS EN DISENT" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-3 w-20 h-1 rounded-full bg-yellow" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { drag: "x", dragConstraints: {
        left: -600,
        right: 0
      }, className: "flex gap-5 cursor-grab active:cursor-grabbing", children: TESTIMONIALS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-[300px] sm:min-w-[360px] bg-card rounded-2xl p-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 text-yellow mb-3", children: Array.from({
          length: 5
        }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 16, fill: "#F4C400" }, i)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-cream/90 mb-4", children: [
          '"',
          t.text,
          '"'
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui uppercase text-sm text-yellow", children: t.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: t.date })
      ] }, t.name)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-14 grid grid-cols-3 gap-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-yellow text-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CountUp, { to: 1200, suffix: "+" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui uppercase text-cream/80 text-sm", children: "Burgers / semaine" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-yellow text-5xl", children: "4.9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui uppercase text-cream/80 text-sm", children: "Satisfaction" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-yellow text-5xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CountUp, { to: 100, suffix: "%" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui uppercase text-cream/80 text-sm", children: "Ingrédients frais" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-5xl text-cream", children: "UN APERÇU" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto mt-3 w-20 h-1 rounded-full bg-yellow" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-3", children: ["photo-1550547660-d9450f859349", "photo-1639024471283-03518883512d", "photo-1586816001966-79b736744398"].map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { initial: {
        opacity: 0,
        scale: 0.9
      }, whileInView: {
        opacity: 1,
        scale: 1
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.1
      }, src: `https://images.unsplash.com/${p}?auto=format&fit=crop&w=800&q=80`, loading: "lazy", alt: "Foodporn", className: `rounded-2xl object-cover w-full ${i === 1 ? "md:row-span-2 h-full" : "h-64"}` }, p)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", className: "border-2 border-yellow text-yellow font-ui font-bold uppercase px-6 h-12 rounded-full inline-flex items-center hover:bg-yellow hover:text-charcoal transition", children: "Voir la galerie" }) })
    ] }) })
  ] });
}
export {
  HomePage as component
};
