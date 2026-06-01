import { useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { BurgerIcon } from "./SauceSplash";

export function PinGate({ correctPin, title, onSuccess }: { correctPin: string; title: string; onSuccess: () => void }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);

  const push = (d: string) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setError(false);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === correctPin) onSuccess();
        else { setError(true); setPin(""); }
      }, 150);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal flex flex-col items-center justify-center px-4">
      <div className="flex items-center gap-2 text-yellow mb-2">
        <BurgerIcon size={28} />
        <span className="font-display text-3xl">MAC BOUFFE</span>
      </div>
      <div className="font-ui uppercase text-cream/80 mb-8 inline-flex items-center gap-1">
        <Lock size={14} /> {title}
      </div>

      <div className="flex gap-3 mb-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={`w-12 h-14 rounded-2xl border-2 flex items-center justify-center font-display text-3xl ${
            error ? "border-red text-red" : "border-yellow/40 text-yellow"
          }`}>
            {pin[i] ? "•" : ""}
          </div>
        ))}
      </div>
      {error && <div className="text-red font-ui uppercase text-sm mb-2">Code incorrect</div>}

      <div className="grid grid-cols-3 gap-3 mt-6">
        {["1","2","3","4","5","6","7","8","9"].map((d) => (
          <motion.button whileTap={{ scale: 0.9 }} key={d} onClick={() => push(d)}
            className="w-20 h-20 rounded-2xl bg-card text-cream font-display text-3xl hover:bg-yellow hover:text-charcoal transition">
            {d}
          </motion.button>
        ))}
        <div />
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => push("0")}
          className="w-20 h-20 rounded-2xl bg-card text-cream font-display text-3xl hover:bg-yellow hover:text-charcoal transition">0</motion.button>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setPin(pin.slice(0, -1))}
          className="w-20 h-20 rounded-2xl bg-card text-cream font-ui uppercase text-sm">Effacer</motion.button>
      </div>
    </div>
  );
}
