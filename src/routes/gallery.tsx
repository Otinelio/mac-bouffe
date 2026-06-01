import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import { SauceSplash } from "@/components/SauceSplash";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Galerie — MAC BOUFFE" },
      { name: "description", content: "La galerie foodporn de Mac Bouffe." },
    ],
  }),
  component: GalleryPage,
});

type Tag = "Tout" | "Burgers" | "Frites" | "Box Meals" | "Ambiance";
interface Photo { id: string; tag: Exclude<Tag, "Tout">; src: string }

const PHOTOS: Photo[] = [
  { id: "1", tag: "Burgers", src: "photo-1568901346375-23c9450c58cd" },
  { id: "2", tag: "Burgers", src: "photo-1550547660-d9450f859349" },
  { id: "3", tag: "Frites", src: "photo-1573080496219-bb080dd4f877" },
  { id: "4", tag: "Frites", src: "photo-1639024471283-03518883512d" },
  { id: "5", tag: "Box Meals", src: "photo-1586816001966-79b736744398" },
  { id: "6", tag: "Box Meals", src: "photo-1561758033-d89a9ad46330" },
  { id: "7", tag: "Burgers", src: "photo-1572802419224-296b0aeee0d9" },
  { id: "8", tag: "Ambiance", src: "photo-1517248135467-4c7edcad34c4" },
  { id: "9", tag: "Burgers", src: "photo-1565299624946-b28f40a0ae38" },
  { id: "10", tag: "Ambiance", src: "photo-1559329007-40df8a9345d8" },
  { id: "11", tag: "Frites", src: "photo-1576107232684-1279f390859f" },
  { id: "12", tag: "Burgers", src: "photo-1606755962773-d324e0a13086" },
];

const TAGS: Tag[] = ["Tout", "Burgers", "Frites", "Box Meals", "Ambiance"];

function GalleryPage() {
  const [active, setActive] = useState<Tag>("Tout");
  const [lightIdx, setLightIdx] = useState<number | null>(null);
  const filtered = PHOTOS.filter((p) => active === "Tout" || p.tag === active);
  const close = () => setLightIdx(null);
  const next = () => setLightIdx((i) => (i === null ? null : (i + 1) % filtered.length));
  const prev = () => setLightIdx((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));

  return (
    <PageTransition>
      <section className="relative pt-28 pb-14 px-4 overflow-hidden text-center">
        <SauceSplash className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-20" size={500} />
        <h1 className="relative font-display text-yellow" style={{ fontSize: "clamp(3rem,10vw,8rem)" }}>
          LA GALERIE <span className="text-cream">FOODPORN</span>
        </h1>
      </section>

      <div className="px-4 mb-8">
        <div className="mx-auto max-w-7xl flex flex-wrap justify-center gap-2">
          {TAGS.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-5 h-10 rounded-full font-ui font-bold uppercase text-sm transition ${
                active === t ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream hover:border-yellow"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <section className="px-4 pb-20">
        <div className="mx-auto max-w-7xl columns-2 md:columns-3 gap-4 space-y-4">
          {filtered.map((p, i) => (
            <motion.button
              key={p.id}
              layout
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              onClick={() => setLightIdx(i)}
              className="group relative block w-full overflow-hidden rounded-2xl break-inside-avoid"
            >
              <img
                src={`https://images.unsplash.com/${p.src}?auto=format&fit=crop&w=800&q=80`}
                alt=""
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition">
                <ZoomIn className="text-yellow opacity-0 group-hover:opacity-100 transition" size={32} />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {lightIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4"
            onClick={close}
          >
            <button onClick={close} className="absolute top-4 right-4 text-cream p-2"><X size={28} /></button>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream p-3 bg-charcoal/60 rounded-full"><ChevronLeft size={28} /></button>
            <button onClick={(e) => { e.stopPropagation(); next(); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-cream p-3 bg-charcoal/60 rounded-full"><ChevronRight size={28} /></button>
            <motion.img
              key={filtered[lightIdx].id}
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              src={`https://images.unsplash.com/${filtered[lightIdx].src}?auto=format&fit=crop&w=1600&q=85`}
              alt=""
              className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
