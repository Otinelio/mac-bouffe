import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronRight, Clock, Flame, Star, Truck } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { SauceSplash } from "@/components/SauceSplash";
import { MenuItemCard } from "@/components/MenuItemCard";
import { DEFAULT_MENU } from "@/lib/menu-data";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MAC BOUFFE — Smash burgers & street food" },
      { name: "description", content: "Smash burgers, frites chargées, box meals. Commande en ligne ou réserve ta table." },
      { property: "og:title", content: "MAC BOUFFE — Le goût de la rue" },
      { property: "og:description", content: "Burgers, frites & box meals qui font fondre." },
    ],
  }),
  component: HomePage,
});

const TAGLINE = "Burgers, frites & box meals qui font fondre";

function useTypewriter(text: string, speed = 35) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= text.length) return;
    const t = setTimeout(() => setI(i + 1), speed);
    return () => clearTimeout(t);
  }, [i, text, speed]);
  return text.slice(0, i);
}

function CountUp({ to, suffix = "", duration = 1500 }: { to: number; suffix?: string; duration?: number }) {
  const [v, setV] = useState(0);
  const [started, setStarted] = useState(false);
  return (
    <motion.span
      onViewportEnter={() => {
        if (started) return;
        setStarted(true);
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }}
      viewport={{ once: true }}
    >
      {v}{suffix}
    </motion.span>
  );
}

function PromoCountdown() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const h = now.getHours();
  const inLunch = h >= 12 && h < 14;
  const inDinner = h >= 18 && h < 21;
  if (!inLunch && !inDinner) return null;
  const end = new Date(now);
  end.setMinutes(0, 0, 0);
  end.setHours(inLunch ? 14 : 21);
  const diff = Math.max(0, end.getTime() - now.getTime());
  const hh = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const mm = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const ss = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  return (
    <section className="stripe-red text-white py-6 px-4">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="font-display text-3xl">OFFRE DU JOUR</div>
        <div className="font-ui uppercase text-lg">Box Smash —  4 000 FCFA au lieu de 4 500</div>
        <div className="inline-flex items-center gap-2 font-display text-2xl bg-black/30 px-4 py-2 rounded-full">
          <Clock size={20} /> {hh}:{mm}:{ss}
        </div>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  { name: "Awa D.", text: "Le Smash Double est juste incroyable, fromage qui coule, viande juteuse. Mon préféré.", date: "Il y a 2 jours" },
  { name: "Moussa K.", text: "Service rapide, frites chargées au top, l'ambiance est dingue.", date: "La semaine dernière" },
  { name: "Fatou S.", text: "Mac Crispy + Ranch = combo parfait. Je commande chaque vendredi.", date: "Il y a 5 jours" },
  { name: "Ibrahima B.", text: "Box Family pour 4, tout le monde s'est régalé. Merci Mac Bouffe !", date: "Il y a 1 semaine" },
];

function HomePage() {
  const typed = useTypewriter(TAGLINE);
  const signatures = DEFAULT_MENU.filter((i) => ["smash-double", "mac-crispy", "box-classic"].includes(i.id));

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden text-cream">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1920&q=80"
            alt=""
            className="w-full h-full object-cover scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-charcoal" />
        </div>
        <SauceSplash color="#F4C400" size={520} className="absolute -top-10 -left-20 opacity-30" />
        <SauceSplash color="#D62828" size={420} className="absolute bottom-10 -right-10 opacity-30" delay={1} />

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.span
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
            className="inline-block bg-red text-white font-ui uppercase tracking-widest text-sm px-5 py-2 rounded-full mb-6"
          >
            Street Food
          </motion.span>
          <h1 className="font-display leading-[0.9]">
            <span className="block text-cream" style={{ fontSize: "clamp(4rem, 12vw, 9rem)" }}>MAC BOUFFE</span>
            <span className="block text-yellow mt-2" style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)" }}>Le goût de la rue</span>
          </h1>
          <p className="mt-6 font-body text-cream/90 text-lg sm:text-xl min-h-[28px]">
            {typed}<span className="text-yellow animate-pulse">|</span>
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/menu" className="bg-yellow text-charcoal font-ui font-bold uppercase px-7 h-12 rounded-full inline-flex items-center gap-1 active:scale-95 transition">
              Commander maintenant <ChevronRight size={18} />
            </Link>
            <Link to="/menu" className="border-2 border-cream text-cream font-ui font-bold uppercase px-7 h-12 rounded-full inline-flex items-center active:scale-95 transition">
              Voir le menu
            </Link>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/70"
        >
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* Highlights strip */}
      <section className="py-12 px-4 bg-charcoal">
        <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Flame, title: "Smash Burgers", sub: "Cuits à la plancha 220°C" },
            { icon: Clock, title: "Prêt en 8 min", sub: "Commande express" },
            { icon: Star, title: "4.9 / 5", sub: "1 200+ avis clients" },
            { icon: Truck, title: "Livraison", sub: "En moins de 30 min" },
          ].map(({ icon: Icon, title, sub }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border-t-4 border-yellow rounded-2xl p-5"
            >
              <Icon className="text-yellow mb-3" size={28} />
              <div className="font-ui font-bold uppercase text-cream">{title}</div>
              <div className="text-sm text-muted-foreground font-body">{sub}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Signatures */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-5xl sm:text-6xl text-cream">NOS INCONTOURNABLES</h2>
            <div className="mx-auto mt-3 w-20 h-1 rounded-full bg-yellow" />
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {signatures.map((it) => (<MenuItemCard key={it.id} item={it} />))}
          </div>
          <div className="text-center mt-10">
            <Link to="/menu" className="inline-flex items-center gap-1 text-yellow font-ui font-bold uppercase hover:gap-2 transition-all">
              Voir tout le menu <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <PromoCountdown />

      {/* Testimonials */}
      <section className="py-20 px-4 bg-charcoal">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-5xl text-cream">CE QU'ILS EN DISENT</h2>
            <div className="mx-auto mt-3 w-20 h-1 rounded-full bg-yellow" />
          </div>
          <motion.div drag="x" dragConstraints={{ left: -600, right: 0 }} className="flex gap-5 cursor-grab active:cursor-grabbing">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="min-w-[300px] sm:min-w-[360px] bg-card rounded-2xl p-6">
                <div className="flex gap-1 text-yellow mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (<Star key={i} size={16} fill="#F4C400" />))}
                </div>
                <p className="font-body text-cream/90 mb-4">"{t.text}"</p>
                <div className="font-ui uppercase text-sm text-yellow">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.date}</div>
              </div>
            ))}
          </motion.div>

          {/* Counters */}
          <div className="mt-14 grid grid-cols-3 gap-4 text-center">
            <div><div className="font-display text-yellow text-5xl"><CountUp to={1200} suffix="+" /></div><div className="font-ui uppercase text-cream/80 text-sm">Burgers / semaine</div></div>
            <div><div className="font-display text-yellow text-5xl">4.9</div><div className="font-ui uppercase text-cream/80 text-sm">Satisfaction</div></div>
            <div><div className="font-display text-yellow text-5xl"><CountUp to={100} suffix="%" /></div><div className="font-ui uppercase text-cream/80 text-sm">Ingrédients frais</div></div>
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-5xl text-cream">UN APERÇU</h2>
            <div className="mx-auto mt-3 w-20 h-1 rounded-full bg-yellow" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "photo-1550547660-d9450f859349",
              "photo-1639024471283-03518883512d",
              "photo-1586816001966-79b736744398",
            ].map((p, i) => (
              <motion.img
                key={p}
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                src={`https://images.unsplash.com/${p}?auto=format&fit=crop&w=800&q=80`}
                loading="lazy"
                alt="Foodporn"
                className={`rounded-2xl object-cover w-full ${i === 1 ? "md:row-span-2 h-full" : "h-64"}`}
              />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="border-2 border-yellow text-yellow font-ui font-bold uppercase px-6 h-12 rounded-full inline-flex items-center hover:bg-yellow hover:text-charcoal transition">
              Voir la galerie
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
