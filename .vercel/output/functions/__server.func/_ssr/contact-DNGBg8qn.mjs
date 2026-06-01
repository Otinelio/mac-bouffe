import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CEYfpr5O.mjs";
import { g as getConfig, w as whatsappUrl } from "./router-j5s055px.mjs";
import { a as MapPin, P as Phone, g as MessageCircle } from "../_libs/lucide-react.mjs";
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
function useOpenStatus() {
  const now = /* @__PURE__ */ new Date();
  const day = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;
  const open = day === 0 ? h >= 12 && h < 22 : h >= 11 && h < 23;
  return open;
}
function ContactPage() {
  const cfg = getConfig();
  const open = useOpenStatus();
  const [form, setForm] = reactExports.useState({
    nom: "",
    email: "",
    objet: "Feedback",
    message: ""
  });
  const submit = (e) => {
    e.preventDefault();
    const msg = ["Message Contact - MAC BOUFFE", "---------------------------------", `Nom : ${form.nom}`, `Email : ${form.email}`, `Objet : ${form.objet}`, `Message : ${form.message}`].join("\n");
    window.open(whatsappUrl(msg), "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-28 pb-10 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-yellow", style: {
        fontSize: "clamp(3rem,9vw,7rem)"
      }, children: "CONTACT" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-cream/80 mt-2", children: "On répond vite, promis." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-4 pb-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl grid md:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-7 space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-2.5 h-2.5 rounded-full ${open ? "bg-green-500" : "bg-red"}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-ui uppercase text-sm text-cream", children: open ? "Ouvert maintenant" : "Fermé" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-yellow mb-2", children: "HORAIRES" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-cream/90", children: [
            "Lundi – Samedi : 11h00 – 23h00",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "Dimanche : 12h00 – 22h00"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "text-yellow shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body", children: cfg.address })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "text-yellow" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: `tel:${cfg.phone}`, className: "font-body hover:text-yellow", children: cfg.phone })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: whatsappUrl("Bonjour Mac Bouffe !"), target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-2 text-white px-5 h-11 rounded-full font-ui font-bold uppercase", style: {
          background: "#25D366"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
          " Écrire sur WhatsApp"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "bg-card rounded-2xl p-7 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-2xl text-yellow", children: "ENVOYEZ UN MESSAGE" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.nom, onChange: (e) => setForm({
          ...form,
          nom: e.target.value
        }), placeholder: "Nom", className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 font-body text-cream outline-none focus:border-yellow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "email", value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), placeholder: "Email", className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 font-body text-cream outline-none focus:border-yellow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: form.objet, onChange: (e) => setForm({
          ...form,
          objet: e.target.value
        }), className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 font-body text-cream outline-none focus:border-yellow", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Feedback" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Commande pro" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Partenariat" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Autre" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, rows: 5, value: form.message, onChange: (e) => setForm({
          ...form,
          message: e.target.value
        }), placeholder: "Votre message", className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 py-3 font-body text-cream outline-none focus:border-yellow resize-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "submit", className: "w-full h-12 rounded-full font-ui font-bold uppercase text-white inline-flex items-center justify-center gap-2", style: {
          background: "#25D366"
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { size: 18 }),
          " Envoyer via WhatsApp"
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "pb-20 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl rounded-2xl overflow-hidden border border-yellow/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Carte", src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15441.97!2d-17.4736!3d14.6928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQxJzM0LjEiTiAxN8KwMjgnMjQuOSJX!5e0!3m2!1sfr!2ssn!4v1700000000", width: "100%", height: "400", style: {
      border: 0,
      filter: "invert(0.9) hue-rotate(180deg)"
    }, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) }) })
  ] });
}
export {
  ContactPage as component
};
