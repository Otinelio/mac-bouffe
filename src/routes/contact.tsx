import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { getConfig, whatsappUrl } from "@/lib/config";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — MAC BOUFFE" },
      { name: "description", content: "Contactez Mac Bouffe : adresse, horaires, message direct." },
    ],
  }),
  component: ContactPage,
});

function useOpenStatus() {
  const now = new Date();
  const day = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;
  const open = day === 0 ? h >= 12 && h < 22 : h >= 11 && h < 23;
  return open;
}

function ContactPage() {
  const cfg = getConfig();
  const open = useOpenStatus();
  const [form, setForm] = useState({ nom: "", email: "", objet: "Feedback", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "Message Contact - MAC BOUFFE",
      "---------------------------------",
      `Nom : ${form.nom}`,
      `Email : ${form.email}`,
      `Objet : ${form.objet}`,
      `Message : ${form.message}`,
    ].join("\n");
    window.open(whatsappUrl(msg), "_blank");
  };

  return (
    <PageTransition>
      <section className="pt-28 pb-10 px-4 text-center">
        <h1 className="font-display text-yellow" style={{ fontSize: "clamp(3rem,9vw,7rem)" }}>CONTACT</h1>
        <p className="font-body text-cream/80 mt-2">On répond vite, promis.</p>
      </section>

      <section className="px-4 pb-16">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-2xl p-7 space-y-5">
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${open ? "bg-green-500" : "bg-red"}`} />
              <span className="font-ui uppercase text-sm text-cream">{open ? "Ouvert maintenant" : "Fermé"}</span>
            </div>
            <div>
              <h3 className="font-display text-2xl text-yellow mb-2">HORAIRES</h3>
              <p className="font-body text-cream/90">Lundi – Samedi : 11h00 – 23h00<br />Dimanche : 12h00 – 22h00</p>
            </div>
            <div className="flex items-start gap-3"><MapPin className="text-yellow shrink-0 mt-0.5" /><span className="font-body">{cfg.address}</span></div>
            <div className="flex items-center gap-3"><Phone className="text-yellow" /><a href={`tel:${cfg.phone}`} className="font-body hover:text-yellow">{cfg.phone}</a></div>
            <a href={whatsappUrl("Bonjour Mac Bouffe !")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-white px-5 h-11 rounded-full font-ui font-bold uppercase" style={{ background: "#25D366" }}>
              <MessageCircle size={18} /> Écrire sur WhatsApp
            </a>
          </div>

          <form onSubmit={submit} className="bg-card rounded-2xl p-7 space-y-4">
            <h3 className="font-display text-2xl text-yellow">ENVOYEZ UN MESSAGE</h3>
            <input required value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} placeholder="Nom" className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 font-body text-cream outline-none focus:border-yellow" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 font-body text-cream outline-none focus:border-yellow" />
            <select value={form.objet} onChange={(e) => setForm({ ...form, objet: e.target.value })} className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 font-body text-cream outline-none focus:border-yellow">
              <option>Feedback</option><option>Commande pro</option><option>Partenariat</option><option>Autre</option>
            </select>
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Votre message" className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 py-3 font-body text-cream outline-none focus:border-yellow resize-none" />
            <button type="submit" className="w-full h-12 rounded-full font-ui font-bold uppercase text-white inline-flex items-center justify-center gap-2" style={{ background: "#25D366" }}>
              <MessageCircle size={18} /> Envoyer via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="mx-auto max-w-6xl rounded-2xl overflow-hidden border border-yellow/30">
          <iframe
            title="Carte"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15441.97!2d-17.4736!3d14.6928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQxJzM0LjEiTiAxN8KwMjgnMjQuOSJX!5e0!3m2!1sfr!2ssn!4v1700000000"
            width="100%" height="400" style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
            loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </PageTransition>
  );
}
