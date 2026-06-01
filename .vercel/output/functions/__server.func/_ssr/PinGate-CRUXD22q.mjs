import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { B as BurgerIcon } from "./router-j5s055px.mjs";
import { u as Lock } from "../_libs/lucide-react.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
function PinGate({ correctPin, title, onSuccess }) {
  const [pin, setPin] = reactExports.useState("");
  const [error, setError] = reactExports.useState(false);
  const push = (d) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === correctPin) onSuccess();
        else {
          setError(true);
          setPin("");
        }
      }, 150);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-charcoal flex flex-col items-center justify-center px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-yellow mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(BurgerIcon, { size: 28 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl", children: "MAC BOUFFE" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-ui uppercase text-cream/80 mb-8 inline-flex items-center gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 14 }),
      " ",
      title
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 mb-2", children: Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-12 h-14 rounded-2xl border-2 flex items-center justify-center font-display text-3xl ${error ? "border-red text-red" : "border-yellow/40 text-yellow"}`, children: pin[i] ? "•" : "" }, i)) }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-red font-ui uppercase text-sm mb-2", children: "Code incorrect" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3 mt-6", children: [
      ["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.button,
        {
          whileTap: { scale: 0.9 },
          onClick: () => push(d),
          className: "w-20 h-20 rounded-2xl bg-card text-cream font-display text-3xl hover:bg-yellow hover:text-charcoal transition",
          children: d
        },
        d
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.button,
        {
          whileTap: { scale: 0.9 },
          onClick: () => push("0"),
          className: "w-20 h-20 rounded-2xl bg-card text-cream font-display text-3xl hover:bg-yellow hover:text-charcoal transition",
          children: "0"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.button,
        {
          whileTap: { scale: 0.9 },
          onClick: () => setPin(pin.slice(0, -1)),
          className: "w-20 h-20 rounded-2xl bg-card text-cream font-ui uppercase text-sm",
          children: "Effacer"
        }
      )
    ] })
  ] });
}
export {
  PinGate as P
};
