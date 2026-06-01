import { motion } from "framer-motion";
import { Flame, Plus, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { MenuItem } from "@/lib/menu-data";
import { formatFCFA } from "@/lib/config";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const { add, setOpen } = useCart();
  const isUnavailable = item.available === false;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ scale: 1.04, boxShadow: "0 8px 32px rgba(244,196,0,0.25)" }}
      transition={{ duration: 0.35 }}
      className="bg-card rounded-2xl overflow-hidden flex flex-col relative"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {item.badges?.[0] && (
          <span className={`absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full font-ui font-bold uppercase text-xs ${
            item.badges[0] === "Nouveau" ? "bg-yellow text-charcoal" : "bg-red text-white"
          }`}>
            {item.badges[0] === "Nouveau" ? <Zap size={12} /> : <Flame size={12} />}
            {item.badges[0]}
          </span>
        )}
        {isUnavailable && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
            <span className="font-display text-2xl text-red">ÉPUISÉ</span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="font-ui font-bold text-lg text-cream leading-tight">{item.name}</h3>
        {item.description && (
          <p className="text-sm text-muted-foreground font-body line-clamp-2">{item.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5">
          {item.badges?.slice(1).map((b) => (
            <span key={b} className="px-2 py-0.5 rounded-full bg-charcoal border border-yellow/30 text-cream/90 font-ui text-xs uppercase">
              {b}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="font-display text-yellow text-3xl leading-none">
            {formatFCFA(item.price)}<span className="font-body text-xs text-cream/70 ml-1">FCFA</span>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            disabled={isUnavailable}
            onClick={() => {
              add(item);
              setOpen(true);
            }}
            className="inline-flex items-center gap-1 bg-yellow text-charcoal font-ui font-bold uppercase text-sm px-4 h-10 rounded-full disabled:opacity-40"
          >
            <Plus size={16} /> Ajouter
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
