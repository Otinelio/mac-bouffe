import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import { MenuItemCard } from "@/components/MenuItemCard";
import { CATEGORIES, loadMenu, type Category, type MenuItem } from "@/lib/menu-data";
import { useCart } from "@/context/CartContext";
import { ShoppingCart } from "lucide-react";
import { formatFCFA } from "@/lib/config";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — MAC BOUFFE" },
      { name: "description", content: "Le menu complet : burgers, frites, box meals, boissons et sauces." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const [active, setActive] = useState<Category>("Burgers");
  const [items, setItems] = useState<MenuItem[]>(loadMenu());
  const { count, total, setOpen } = useCart();

  useEffect(() => {
    const r = () => setItems(loadMenu());
    window.addEventListener("macbouffe:menu", r);
    return () => window.removeEventListener("macbouffe:menu", r);
  }, []);

  return (
    <PageTransition>
      <section className="stripe-yellow text-cream pt-28 pb-14 px-4">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="font-display text-cream" style={{ fontSize: "clamp(4rem,10vw,8rem)" }}>
            <span className="text-yellow">LE</span> MENU
          </h1>
          <p className="font-body text-cream/80 mt-3">
            Commandez en salle, à emporter ou en livraison.
          </p>
        </div>
      </section>

      <div className="sticky top-16 z-30 bg-charcoal/95 backdrop-blur border-b border-yellow/30">
        <div className="mx-auto max-w-7xl px-4 py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 h-10 rounded-full font-ui font-bold uppercase text-sm whitespace-nowrap transition ${
                  active === c ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream hover:border-yellow"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 px-4">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-4xl text-yellow mb-6">{active}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.filter((i) => i.category === active).map((i) => (
              <MenuItemCard key={i.id} item={i} />
            ))}
          </div>
        </div>
      </section>

      {count > 0 && (
        <button
          onClick={() => setOpen(true)}
          className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-yellow text-charcoal font-ui font-bold uppercase rounded-full px-6 h-12 inline-flex items-center gap-2 shadow-xl shadow-yellow/30"
        >
          <ShoppingCart size={18} /> Commander ({count}) — {formatFCFA(total)} FCFA
        </button>
      )}
    </PageTransition>
  );
}
