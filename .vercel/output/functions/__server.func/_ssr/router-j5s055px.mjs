import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, b as useRouterState, O as Outlet, H as HeadContent, S as Scripts, d as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import { S as ShoppingCart, M as Menu, X, a as MapPin, P as Phone, I as Instagram, F as Facebook, b as Music2, c as Minus, d as Plus, T as Trash2, e as Truck, f as Store, g as MessageCircle } from "../_libs/lucide-react.mjs";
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
const appCss = "/assets/styles-TNYU7Gc5.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const Ctx$1 = reactExports.createContext(null);
const KEY$2 = "macbouffe.cart.v1";
function CartProvider({ children }) {
  const [lines, setLines] = reactExports.useState([]);
  const [open, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY$2);
      if (raw) setLines(JSON.parse(raw));
    } catch {
    }
  }, []);
  reactExports.useEffect(() => {
    localStorage.setItem(KEY$2, JSON.stringify(lines));
  }, [lines]);
  const add = (item) => setLines((p) => {
    const f = p.find((l) => l.item.id === item.id);
    if (f) return p.map((l) => l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l);
    return [...p, { item, qty: 1 }];
  });
  const remove = (id) => setLines((p) => p.filter((l) => l.item.id !== id));
  const setQty = (id, qty) => setLines((p) => qty <= 0 ? p.filter((l) => l.item.id !== id) : p.map((l) => l.item.id === id ? { ...l, qty } : l));
  const clear = () => setLines([]);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx$1.Provider, { value: { lines, count, total, add, remove, setQty, clear, open, setOpen }, children });
}
function useCart() {
  const c = reactExports.useContext(Ctx$1);
  if (!c) throw new Error("useCart must be inside CartProvider");
  return c;
}
function SauceSplash({
  color = "#F4C400",
  className = "",
  size = 320,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.svg,
    {
      "aria-hidden": true,
      viewBox: "0 0 200 200",
      width: size,
      height: size,
      className: `pointer-events-none select-none ${className}`,
      initial: { y: 0 },
      animate: { y: [0, -8, 0, 8, 0] },
      transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "path",
        {
          fill: color,
          d: "M44 92c-12-22 6-58 36-66 28-7 44 12 70 6 28-6 44 16 38 42-5 22-30 30-32 50-2 22-22 38-50 32-30-6-30 8-50-4-22-13-16-44-12-60Z",
          opacity: "0.85"
        }
      )
    }
  );
}
function BurgerIcon({ size = 24, className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", className, "aria-hidden": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 11c0-4 4-7 9-7s9 3 9 7", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 13h18", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 17c1.5 1.5 3 1 4.5 0s3 1 4.5 0 3 1 4.5 0 2 1 3.5 0", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 20h14", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
  ] });
}
const LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" }
];
function Navbar() {
  const { count, setOpen: setCartOpen } = useCart();
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [mobileOpen, setMobileOpen] = reactExports.useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: `fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-300 ${scrolled ? "bg-charcoal border-b border-yellow/60" : "bg-transparent"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl h-full px-4 sm:px-6 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 text-yellow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BurgerIcon, { size: 28 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl", children: "MAC BOUFFE" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-7", children: LINKS.map((l) => {
            const active = l.to === "/" ? path === "/" : path.startsWith(l.to);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: l.to,
                className: `font-ui uppercase text-sm tracking-wide transition-colors ${active ? "text-yellow font-bold underline underline-offset-8 decoration-2" : "text-cream hover:text-yellow"}`,
                children: l.label
              },
              l.to
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setCartOpen(true),
                className: "relative p-2 rounded-full text-cream hover:text-yellow transition-colors",
                "aria-label": "Panier",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 22 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      initial: { scale: 0 },
                      animate: { scale: [0, 1.3, 1] },
                      exit: { scale: 0 },
                      className: "absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-red text-white text-[11px] font-bold flex items-center justify-center",
                      children: count
                    },
                    count
                  ) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/menu",
                className: "hidden sm:inline-flex items-center font-ui font-bold uppercase text-sm bg-yellow text-charcoal px-5 h-10 rounded-full hover:brightness-110 active:scale-95 transition",
                children: "Commander"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: () => setMobileOpen(true),
                className: "md:hidden p-2 text-cream",
                "aria-label": "Menu",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 24 })
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: mobileOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        className: "fixed inset-0 z-[60] bg-charcoal md:hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-16 px-4 flex items-center justify-between border-b border-yellow/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl text-yellow", children: "MAC BOUFFE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setMobileOpen(false), className: "p-2 text-cream", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "p-6 flex flex-col gap-5", children: [
            LINKS.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: l.to,
                onClick: () => setMobileOpen(false),
                className: "font-ui uppercase text-2xl text-cream hover:text-yellow",
                children: l.label
              },
              l.to
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/reserve",
                onClick: () => setMobileOpen(false),
                className: "mt-4 inline-flex items-center justify-center font-ui font-bold uppercase bg-yellow text-charcoal h-12 rounded-full",
                children: "Réserver une table"
              }
            )
          ] })
        ]
      }
    ) })
  ] });
}
const DEFAULT_CONFIG = {
  whatsappNumber: "+221770000000",
  // change me
  restaurantName: "MAC BOUFFE",
  tagline: "Mange bien. Mange vite. Mange Mac.",
  receptionPin: "9999",
  adminPin: "9999",
  address: "Av. Cheikh Anta Diop, Dakar",
  phone: "+221 77 000 00 00",
  instagram: "https://instagram.com/macbouffe",
  facebook: "https://facebook.com/macbouffe",
  tiktok: "https://tiktok.com/@macbouffe"
};
const KEY$1 = "macbouffe.settings.v1";
function getConfig() {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = localStorage.getItem(KEY$1);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}
function setConfig(patch) {
  const next = { ...getConfig(), ...patch };
  localStorage.setItem(KEY$1, JSON.stringify(next));
  window.dispatchEvent(new Event("macbouffe:config"));
  return next;
}
function whatsappUrl(message) {
  const phone = getConfig().whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
function formatFCFA(n) {
  return new Intl.NumberFormat("fr-FR").format(n);
}
function Footer() {
  const cfg = getConfig();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-charcoal text-cream pt-16 pb-6 px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl text-yellow", children: "MAC BOUFFE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-ui uppercase tracking-widest text-cream/80 mt-2", children: cfg.tagline })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-3 gap-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-2xl text-yellow mb-4", children: "Liens rapides" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 font-ui uppercase text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "hover:text-yellow", children: "Menu" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "hover:text-yellow", children: "À Propos" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", className: "hover:text-yellow", children: "Galerie" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "hover:text-yellow", children: "Réserver" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "hover:text-yellow", children: "Contact" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-2xl text-yellow mb-4", children: "Horaires & Adresse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 font-body text-sm text-cream/90", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Lundi – Samedi : 11h00 – 23h00" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "Dimanche : 12h00 – 22h00" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2 pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-yellow" }),
            " ",
            cfg.address
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "text-yellow" }),
            " ",
            cfg.phone
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display text-2xl text-yellow mb-4", children: "Suivez-nous" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: cfg.instagram, target: "_blank", rel: "noreferrer", className: "p-3 rounded-full bg-card hover:text-yellow transition", "aria-label": "Instagram", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: cfg.facebook, target: "_blank", rel: "noreferrer", className: "p-3 rounded-full bg-card hover:text-yellow transition", "aria-label": "Facebook", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Facebook, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: cfg.tiktok, target: "_blank", rel: "noreferrer", className: "p-3 rounded-full bg-card hover:text-yellow transition", "aria-label": "TikTok", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Music2, {}) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-12 border-t border-yellow/50 pt-5 text-center text-xs font-ui uppercase tracking-widest text-cream/70", children: "© 2025 Mac Bouffe — Tous droits réservés" })
  ] }) });
}
function CartDrawer() {
  const { open, setOpen, lines, total, setQty, remove, clear } = useCart();
  const [mode, setMode] = reactExports.useState("Livraison");
  const [address, setAddress] = reactExports.useState("");
  const buildMessage = () => {
    const lns = lines.map((l) => `${l.item.name} x${l.qty} — ${formatFCFA(l.qty * l.item.price)} FCFA`).join("\n");
    return [
      "Nouvelle Commande - MAC BOUFFE",
      "---------------------------------",
      lns,
      "---------------------------------",
      `Total : ${formatFCFA(total)} FCFA`,
      `Mode : ${mode}`,
      mode === "Livraison" ? `Adresse : ${address || "-"}` : "Adresse : -",
      "---------------------------------",
      "Merci !"
    ].join("\n");
  };
  const handleSend = () => {
    window.open(whatsappUrl(buildMessage()), "_blank");
    clear();
    setOpen(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => setOpen(false),
        className: "fixed inset-0 z-[70] bg-black/60"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "tween", duration: 0.3, ease: "easeOut" },
        className: "fixed right-0 top-0 bottom-0 z-[75] w-full sm:w-[440px] glass border-l border-yellow/40 flex flex-col",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "flex items-center justify-between p-5 border-b border-yellow/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-ui font-bold uppercase text-cream text-xl", children: "Votre commande" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(false), className: "text-cream hover:text-yellow", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: [
            lines.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-cream/70 py-16 font-body", children: "Votre panier est vide." }),
            lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 bg-card rounded-2xl p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: l.item.image, alt: "", className: "w-16 h-16 rounded-xl object-cover", loading: "lazy" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-ui font-bold text-cream truncate", children: l.item.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-yellow font-display text-xl leading-none", children: [
                  formatFCFA(l.item.price),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-cream/60 font-body ml-1", children: "FCFA" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(l.item.id, l.qty - 1), className: "w-7 h-7 rounded-full bg-charcoal border border-yellow/40 text-yellow flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 14 }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui font-bold w-6 text-center text-cream", children: l.qty }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setQty(l.item.id, l.qty + 1), className: "w-7 h-7 rounded-full bg-yellow text-charcoal flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(l.item.id), className: "ml-auto text-red hover:opacity-80", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }) })
                ] })
              ] })
            ] }, l.item.id))
          ] }),
          lines.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-yellow/30 p-5 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui uppercase text-cream/80", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-yellow text-4xl", children: [
                formatFCFA(total),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-body text-cream/70 ml-1", children: "FCFA" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: ["Livraison", "À emporter"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: () => setMode(m),
                className: `h-11 rounded-full font-ui font-bold uppercase text-sm inline-flex items-center justify-center gap-2 transition ${mode === m ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream"}`,
                children: [
                  m === "Livraison" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Store, { size: 16 }),
                  " ",
                  m
                ]
              },
              m
            )) }),
            mode === "Livraison" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Adresse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-3 h-12", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-yellow" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: address,
                    onChange: (e) => setAddress(e.target.value),
                    placeholder: "Votre adresse de livraison",
                    className: "bg-transparent flex-1 outline-none text-cream placeholder:text-cream/40 font-body"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                onClick: handleSend,
                className: "w-full h-12 rounded-full font-ui font-bold uppercase text-sm inline-flex items-center justify-center gap-2 text-white",
                style: { background: "#25D366" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
                  " Envoyer la commande via WhatsApp"
                ]
              }
            )
          ] })
        ]
      }
    )
  ] }) });
}
function CartFab() {
  const { count, setOpen } = useCart();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      onClick: () => setOpen(true),
      className: "fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-yellow text-charcoal shadow-xl shadow-yellow/30 flex items-center justify-center active:scale-95 transition",
      "aria-label": "Ouvrir le panier",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { size: 22 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.span,
          {
            initial: { scale: 0 },
            animate: { scale: [0, 1.3, 1] },
            exit: { scale: 0 },
            className: "absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-red text-white text-xs font-bold flex items-center justify-center",
            children: count
          },
          count
        ) })
      ]
    }
  );
}
const KEY = "macbouffe.orders.v1";
function loadOrders() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
function saveOrders(o) {
  localStorage.setItem(KEY, JSON.stringify(o));
  window.dispatchEvent(new Event("macbouffe:orders"));
}
function createOrder(tableNumber, customerName, lines) {
  const order = {
    id: `O-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    tableNumber,
    customerName,
    items: lines.map((l) => ({ id: l.item.id, name: l.item.name, price: l.item.price, qty: l.qty })),
    total: lines.reduce((s, l) => s + l.qty * l.item.price, 0),
    timestamp: Date.now(),
    status: "Pending"
  };
  const all = loadOrders();
  saveOrders([order, ...all]);
  return order;
}
function updateOrderStatus(id, status) {
  saveOrders(loadOrders().map((o) => o.id === id ? { ...o, status } : o));
}
const Ctx = reactExports.createContext(null);
function OrdersProvider({ children }) {
  const [orders, setOrders] = reactExports.useState([]);
  const reload = () => setOrders(loadOrders());
  reactExports.useEffect(() => {
    reload();
    const onChange = () => reload();
    window.addEventListener("macbouffe:orders", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("macbouffe:orders", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Ctx.Provider, { value: { orders, reload }, children });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-charcoal px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-8xl text-yellow", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 font-ui uppercase text-cream/80", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "mt-6 inline-flex bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-11 rounded-full items-center", children: "Retour à l'accueil" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-charcoal px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl text-yellow", children: "Une erreur est survenue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-cream/80 font-body", children: "Réessayez ou revenez à l'accueil." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex gap-2 justify-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        router2.invalidate();
        reset();
      }, className: "bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-11 rounded-full", children: "Réessayer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/", className: "border border-cream/50 text-cream font-ui font-bold uppercase px-5 h-11 rounded-full inline-flex items-center", children: "Accueil" })
    ] })
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#F4C400" },
      { title: "MAC BOUFFE — Le goût de la rue" },
      { name: "description", content: "Burgers, frites & box meals qui font fondre. Mange bien. Mange vite. Mange Mac." },
      { property: "og:title", content: "MAC BOUFFE — Le goût de la rue" },
      { property: "og:description", content: "Street food urbain : smash burgers, frites chargées, box meals." },
      { property: "og:type", content: "website" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap"
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isStandalone = path.startsWith("/table/") || path.startsWith("/reception") || path.startsWith("/admin");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(CartProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(OrdersProvider, { children: [
    !isStandalone && /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}, path) }),
    !isStandalone && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    !isStandalone && /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {}),
    !isStandalone && /* @__PURE__ */ jsxRuntimeExports.jsx(CartFab, {})
  ] }) }) });
}
const $$splitComponentImporter$8 = () => import("./reserve-Cn3bdJb9.mjs");
const Route$8 = createFileRoute("/reserve")({
  head: () => ({
    meta: [{
      title: "Réserver — MAC BOUFFE"
    }, {
      name: "description",
      content: "Réservez votre table chez Mac Bouffe."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./reception-CksTz-va.mjs");
const Route$7 = createFileRoute("/reception")({
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./menu-sgQKokcS.mjs");
const Route$6 = createFileRoute("/menu")({
  head: () => ({
    meta: [{
      title: "Menu — MAC BOUFFE"
    }, {
      name: "description",
      content: "Le menu complet : burgers, frites, box meals, boissons et sauces."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./gallery-BI-TcE6B.mjs");
const Route$5 = createFileRoute("/gallery")({
  head: () => ({
    meta: [{
      title: "Galerie — MAC BOUFFE"
    }, {
      name: "description",
      content: "La galerie foodporn de Mac Bouffe."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-DNGBg8qn.mjs");
const Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact — MAC BOUFFE"
    }, {
      name: "description",
      content: "Contactez Mac Bouffe : adresse, horaires, message direct."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin-CHDnY7dG.mjs");
const Route$3 = createFileRoute("/admin")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./about-hnA1ipr5.mjs");
const Route$2 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "À Propos — MAC BOUFFE"
    }, {
      name: "description",
      content: "L'histoire, les valeurs et l'équipe derrière Mac Bouffe."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-BhhC2dXj.mjs");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "MAC BOUFFE — Smash burgers & street food"
    }, {
      name: "description",
      content: "Smash burgers, frites chargées, box meals. Commande en ligne ou réserve ta table."
    }, {
      property: "og:title",
      content: "MAC BOUFFE — Le goût de la rue"
    }, {
      property: "og:description",
      content: "Burgers, frites & box meals qui font fondre."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./table._tableNumber-CHbD-zWh.mjs");
const Route = createFileRoute("/table/$tableNumber")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ReserveRoute = Route$8.update({
  id: "/reserve",
  path: "/reserve",
  getParentRoute: () => Route$9
});
const ReceptionRoute = Route$7.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$9
});
const MenuRoute = Route$6.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => Route$9
});
const GalleryRoute = Route$5.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$9
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$9
});
const AdminRoute = Route$3.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$9
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const TableTableNumberRoute = Route.update({
  id: "/table/$tableNumber",
  path: "/table/$tableNumber",
  getParentRoute: () => Route$9
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute,
  ContactRoute,
  GalleryRoute,
  MenuRoute,
  ReceptionRoute,
  ReserveRoute,
  TableTableNumberRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  BurgerIcon as B,
  DEFAULT_CONFIG as D,
  SauceSplash as S,
  useCart as a,
  createOrder as c,
  formatFCFA as f,
  getConfig as g,
  loadOrders as l,
  router as r,
  setConfig as s,
  updateOrderStatus as u,
  whatsappUrl as w
};
