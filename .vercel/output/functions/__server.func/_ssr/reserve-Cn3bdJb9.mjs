import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CEYfpr5O.mjs";
import { w as whatsappUrl } from "./router-j5s055px.mjs";
import { C as Check, h as Calendar, i as Clock, U as Users } from "../_libs/lucide-react.mjs";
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
function ReservePage() {
  const [form, setForm] = reactExports.useState({
    nom: "",
    phone: "",
    date: "",
    heure: "19h",
    couverts: 2,
    demande: ""
  });
  const [sent, setSent] = reactExports.useState(false);
  const submit = (e) => {
    e.preventDefault();
    const msg = ["Réservation Table - MAC BOUFFE", "---------------------------------", `Nom : ${form.nom}`, `Tel : ${form.phone}`, `Date : ${form.date} à ${form.heure}`, `Couverts : ${form.couverts} personnes`, `Demande : ${form.demande || "Aucune"}`, "---------------------------------"].join("\n");
    window.open(whatsappUrl(msg), "_blank");
    setSent(true);
  };
  const hours = Array.from({
    length: 12
  }, (_, i) => `${11 + i}h`);
  if (sent) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PageTransition, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "min-h-[70vh] flex items-center justify-center px-4 pt-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center bg-card rounded-2xl p-10 max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto w-20 h-20 rounded-full bg-yellow text-charcoal flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 40, strokeWidth: 3 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl text-yellow", children: "DEMANDE ENVOYÉE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-cream/90 mt-3", children: "Votre demande a été envoyée. Nous vous confirmons rapidement." })
    ] }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pt-28 pb-10 px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-yellow", style: {
        fontSize: "clamp(3rem,9vw,7rem)"
      }, children: "RÉSERVER" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-cream/80 mt-2", children: "Une table vous attend." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-4 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "mx-auto max-w-2xl bg-card rounded-2xl p-7 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Nom complet", value: form.nom, onChange: (e) => setForm({
        ...form,
        nom: e.target.value
      }), className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 text-cream outline-none focus:border-yellow" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Téléphone", value: form.phone, onChange: (e) => setForm({
        ...form,
        phone: e.target.value
      }), className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 text-cream outline-none focus:border-yellow" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 18, className: "text-yellow" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "date", value: form.date, onChange: (e) => setForm({
            ...form,
            date: e.target.value
          }), className: "bg-transparent flex-1 text-cream outline-none" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18, className: "text-yellow" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.heure, onChange: (e) => setForm({
            ...form,
            heure: e.target.value
          }), className: "bg-transparent flex-1 text-cream outline-none", children: hours.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { className: "bg-charcoal", children: h }, h)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18, className: "text-yellow" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: form.couverts, onChange: (e) => setForm({
          ...form,
          couverts: Number(e.target.value)
        }), className: "bg-transparent flex-1 text-cream outline-none", children: Array.from({
          length: 20
        }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: n, className: "bg-charcoal", children: [
          n,
          " ",
          n > 1 ? "personnes" : "personne"
        ] }, n)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { rows: 3, placeholder: "Demande spéciale (optionnel)", value: form.demande, onChange: (e) => setForm({
        ...form,
        demande: e.target.value
      }), className: "w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 py-3 text-cream outline-none focus:border-yellow resize-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", className: "w-full h-12 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase active:scale-95 transition", children: "Envoyer la demande" })
    ] }) })
  ] });
}
export {
  ReservePage as component
};
