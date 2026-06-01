import { AnimatePresence, motion } from "framer-motion";
import { MapPin, MessageCircle, Minus, Plus, Store, Trash2, Truck, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatFCFA, whatsappUrl } from "@/lib/config";

export function CartDrawer() {
  const { open, setOpen, lines, total, setQty, remove, clear } = useCart();
  const [mode, setMode] = useState<"Livraison" | "À emporter">("Livraison");
  const [address, setAddress] = useState("");

  const buildMessage = () => {
    const lns = lines
      .map((l) => `${l.item.name} x${l.qty} — ${formatFCFA(l.qty * l.item.price)} FCFA`)
      .join("\n");
    return [
      "Nouvelle Commande - MAC BOUFFE",
      "---------------------------------",
      lns,
      "---------------------------------",
      `Total : ${formatFCFA(total)} FCFA`,
      `Mode : ${mode}`,
      mode === "Livraison" ? `Adresse : ${address || "-"}` : "Adresse : -",
      "---------------------------------",
      "Merci !",
    ].join("\n");
  };

  const handleSend = () => {
    window.open(whatsappUrl(buildMessage()), "_blank");
    clear();
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[70] bg-black/60"
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className="fixed right-0 top-0 bottom-0 z-[75] w-full sm:w-[440px] glass border-l border-yellow/40 flex flex-col"
          >
            <header className="flex items-center justify-between p-5 border-b border-yellow/30">
              <h3 className="font-ui font-bold uppercase text-cream text-xl">Votre commande</h3>
              <button onClick={() => setOpen(false)} className="text-cream hover:text-yellow"><X /></button>
            </header>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {lines.length === 0 && (
                <div className="text-center text-cream/70 py-16 font-body">
                  Votre panier est vide.
                </div>
              )}
              {lines.map((l) => (
                <div key={l.item.id} className="flex gap-3 bg-card rounded-2xl p-3">
                  <img src={l.item.image} alt="" className="w-16 h-16 rounded-xl object-cover" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <div className="font-ui font-bold text-cream truncate">{l.item.name}</div>
                    <div className="text-yellow font-display text-xl leading-none">
                      {formatFCFA(l.item.price)}<span className="text-xs text-cream/60 font-body ml-1">FCFA</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => setQty(l.item.id, l.qty - 1)} className="w-7 h-7 rounded-full bg-charcoal border border-yellow/40 text-yellow flex items-center justify-center"><Minus size={14} /></button>
                      <span className="font-ui font-bold w-6 text-center text-cream">{l.qty}</span>
                      <button onClick={() => setQty(l.item.id, l.qty + 1)} className="w-7 h-7 rounded-full bg-yellow text-charcoal flex items-center justify-center"><Plus size={14} /></button>
                      <button onClick={() => remove(l.item.id)} className="ml-auto text-red hover:opacity-80"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-yellow/30 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-ui uppercase text-cream/80">Total</span>
                  <span className="font-display text-yellow text-4xl">
                    {formatFCFA(total)}<span className="text-sm font-body text-cream/70 ml-1">FCFA</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(["Livraison", "À emporter"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMode(m)}
                      className={`h-11 rounded-full font-ui font-bold uppercase text-sm inline-flex items-center justify-center gap-2 transition ${
                        mode === m ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream"
                      }`}
                    >
                      {m === "Livraison" ? <Truck size={16} /> : <Store size={16} />} {m}
                    </button>
                  ))}
                </div>
                {mode === "Livraison" && (
                  <label className="block">
                    <span className="sr-only">Adresse</span>
                    <div className="flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-3 h-12">
                      <MapPin size={16} className="text-yellow" />
                      <input
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Votre adresse de livraison"
                        className="bg-transparent flex-1 outline-none text-cream placeholder:text-cream/40 font-body"
                      />
                    </div>
                  </label>
                )}
                <button
                  onClick={handleSend}
                  className="w-full h-12 rounded-full font-ui font-bold uppercase text-sm inline-flex items-center justify-center gap-2 text-white"
                  style={{ background: "#25D366" }}
                >
                  <MessageCircle size={18} /> Envoyer la commande via WhatsApp
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
