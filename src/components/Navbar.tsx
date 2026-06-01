import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { BurgerIcon } from "./SauceSplash";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const { count, setOpen: setCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-colors duration-300 ${
          scrolled ? "bg-charcoal border-b border-yellow/60" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-yellow">
            <BurgerIcon size={28} />
            <span className="font-display text-2xl">MAC BOUFFE</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7">
            {LINKS.map((l) => {
              const active = l.to === "/" ? path === "/" : path.startsWith(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`font-ui uppercase text-sm tracking-wide transition-colors ${
                    active ? "text-yellow font-bold underline underline-offset-8 decoration-2" : "text-cream hover:text-yellow"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 rounded-full text-cream hover:text-yellow transition-colors"
              aria-label="Panier"
            >
              <ShoppingCart size={22} />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.3, 1] }}
                    exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-red text-white text-[11px] font-bold flex items-center justify-center"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link
              to="/menu"
              className="hidden sm:inline-flex items-center font-ui font-bold uppercase text-sm bg-yellow text-charcoal px-5 h-10 rounded-full hover:brightness-110 active:scale-95 transition"
            >
              Commander
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 text-cream"
              aria-label="Menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal md:hidden"
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-yellow/40">
              <span className="font-display text-2xl text-yellow">MAC BOUFFE</span>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-cream"><X /></button>
            </div>
            <nav className="p-6 flex flex-col gap-5">
              {LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="font-ui uppercase text-2xl text-cream hover:text-yellow"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/reserve"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center font-ui font-bold uppercase bg-yellow text-charcoal h-12 rounded-full"
              >
                Réserver une table
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
