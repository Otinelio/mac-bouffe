import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Flame, Heart, Leaf, Star } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { SauceSplash } from "@/components/SauceSplash";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "À Propos — MAC BOUFFE" },
      { name: "description", content: "L'histoire, les valeurs et l'équipe derrière Mac Bouffe." },
    ],
  }),
  component: AboutPage,
});

const TIMELINE = [
  { year: "2021", title: "L'idée", text: "Trois amis passionnés de street food décident d'ouvrir un spot." },
  { year: "2022", title: "Premier comptoir", text: "Ouverture du tout premier Mac Bouffe à Dakar." },
  { year: "2023", title: "1000ème burger", text: "On dépasse les 1000 burgers vendus en un mois." },
  { year: "2025", title: "Le mouvement", text: "Mac Bouffe devient une référence du smash burger au Sénégal." },
];

function AboutPage() {
  return (
    <PageTransition>
      <section className="relative pt-28 pb-16 px-4 overflow-hidden">
        <SauceSplash color="#F4C400" className="absolute -top-10 -left-20 opacity-20" size={480} />
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="font-display text-yellow" style={{ fontSize: "clamp(3.5rem,9vw,7rem)" }}>NOTRE HISTOIRE</h1>
            <p className="mt-6 font-body text-cream/90 text-lg max-w-xl">
              Mac Bouffe est né d'une obsession : faire le meilleur burger possible. Pas de chichi.
              De la viande fraîche, des buns moelleux, des sauces maison et beaucoup d'amour.
            </p>
          </div>
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            src="https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1200&q=80"
            alt="Assemblage burger"
            className="rounded-2xl object-cover w-full h-[460px]"
            loading="lazy"
          />
        </div>
      </section>

      <section className="py-16 px-4 bg-charcoal">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-display text-4xl text-cream text-center mb-12">NOTRE PARCOURS</h2>
          <div className="space-y-6">
            {TIMELINE.map((t, i) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: i % 2 ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="flex gap-5 bg-card rounded-2xl p-5 border-l-4 border-yellow"
              >
                <div className="font-display text-3xl text-yellow w-24">{t.year}</div>
                <div>
                  <h3 className="font-ui font-bold uppercase text-cream text-lg">{t.title}</h3>
                  <p className="text-muted-foreground font-body mt-1">{t.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-6">
          {[
            { Icon: Flame, title: "Toujours chaud", text: "Servi à la minute, jamais sous la lampe." },
            { Icon: Leaf, title: "Ingrédients frais", text: "Buns briochés du jour, viande fraîche locale." },
            { Icon: Heart, title: "Fait avec passion", text: "Chaque burger est une œuvre." },
          ].map(({ Icon, title, text }) => (
            <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-2xl p-7 text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-yellow text-charcoal flex items-center justify-center mb-4">
                <Icon size={28} />
              </div>
              <h3 className="font-ui font-bold uppercase text-cream text-xl">{title}</h3>
              <p className="text-muted-foreground font-body mt-2">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 bg-charcoal">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-4xl text-cream text-center mb-10">L'ÉQUIPE</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: "Cheikh Diallo", role: "Co-fondateur & Chef", img: "photo-1583394293214-28ded15ee548" },
              { name: "Aminata Sow", role: "Co-fondatrice", img: "photo-1438761681033-6461ffad8d80" },
              { name: "Khadim Ndiaye", role: "Chef de cuisine", img: "photo-1577219491135-ce391730fb2c" },
            ].map((m) => (
              <div key={m.name} className="bg-card rounded-2xl overflow-hidden">
                <img src={`https://images.unsplash.com/${m.img}?auto=format&fit=crop&w=600&q=80`} alt={m.name} className="w-full h-72 object-cover" loading="lazy" />
                <div className="p-5">
                  <div className="font-ui font-bold uppercase text-cream text-lg">{m.name}</div>
                  <div className="text-yellow font-body text-sm flex items-center gap-1 mt-1"><Star size={12} fill="#F4C400" /> {m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
