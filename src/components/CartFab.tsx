import { ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export function CartFab() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      className="fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full bg-yellow text-charcoal shadow-xl shadow-yellow/30 flex items-center justify-center active:scale-95 transition"
      aria-label="Ouvrir le panier"
    >
      <ShoppingCart size={22} />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.3, 1] }}
            exit={{ scale: 0 }}
            className="absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 rounded-full bg-red text-white text-xs font-bold flex items-center justify-center"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
