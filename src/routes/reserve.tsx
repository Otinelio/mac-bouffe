import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, Check, Clock, Users } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { whatsappUrl } from "@/lib/config";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Réserver — MAC BOUFFE" },
      { name: "description", content: "Réservez votre table chez Mac Bouffe." },
    ],
  }),
  component: ReservePage,
});

function ReservePage() {
  const [form, setForm] = useState({ nom: "", phone: "", date: "", heure: "19h", couverts: 2, demande: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "Réservation Table - MAC BOUFFE",
      "---------------------------------",
      `Nom : ${form.nom}`,
      `Tel : ${form.phone}`,
      `Date : ${form.date} à ${form.heure}`,
      `Couverts : ${form.couverts} personnes`,
      `Demande : ${form.demande || "Aucune"}`,
      "---------------------------------",
    ].join("\n");
    window.open(whatsappUrl(msg), "_blank");
    setSent(true);
  };

  const hours = Array.from({ length: 12 }, (_, i) => `${11 + i}h`);

  if (sent) {
    return (
      <PageTransition>
        <section className="min-h-[70vh] flex items-center justify-center px-4 pt-20">
          <div className="text-center bg-card rounded-2xl p-10 max-w-md">
            <div className="mx-auto w-20 h-20 rounded-full bg-yellow text-charcoal flex items-center justify-center mb-5">
              <Check size={40} strokeWidth={3} />
            </div>
            <h2 className="font-display text-4xl text-yellow">DEMANDE ENVOYÉE</h2>
            <p className="font-body text-cream/90 mt-3">Votre demande a été envoyée. Nous vous confirmons rapidement.</p>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="pt-28 pb-10 px-4 text-center">
        <h1 className="font-display text-yellow" style={{ fontSize: "clamp(3rem,9vw,7rem)" }}>RÉSERVER</h1>
        <p className="font-body text-cream/80 mt-2">Une table vous attend.</p>
      </section>

      <section className="px-4 pb-20">
        <form onSubmit={submit} className="mx-auto max-w-2xl bg-card rounded-2xl p-7 space-y-4">
          <input required placeholder="Nom complet" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 text-cream outline-none focus:border-yellow" />
          <input required placeholder="Téléphone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12 text-cream outline-none focus:border-yellow" />
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12">
              <Calendar size={18} className="text-yellow" />
              <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-transparent flex-1 text-cream outline-none" />
            </label>
            <label className="flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12">
              <Clock size={18} className="text-yellow" />
              <select value={form.heure} onChange={(e) => setForm({ ...form, heure: e.target.value })} className="bg-transparent flex-1 text-cream outline-none">
                {hours.map((h) => <option key={h} className="bg-charcoal">{h}</option>)}
              </select>
            </label>
          </div>
          <label className="flex items-center gap-2 bg-charcoal border border-yellow/30 rounded-2xl px-4 h-12">
            <Users size={18} className="text-yellow" />
            <select value={form.couverts} onChange={(e) => setForm({ ...form, couverts: Number(e.target.value) })} className="bg-transparent flex-1 text-cream outline-none">
              {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => <option key={n} value={n} className="bg-charcoal">{n} {n > 1 ? "personnes" : "personne"}</option>)}
            </select>
          </label>
          <textarea rows={3} placeholder="Demande spéciale (optionnel)" value={form.demande} onChange={(e) => setForm({ ...form, demande: e.target.value })} className="w-full bg-charcoal border border-yellow/30 rounded-2xl px-4 py-3 text-cream outline-none focus:border-yellow resize-none" />
          <button type="submit" className="w-full h-12 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase active:scale-95 transition">
            Envoyer la demande
          </button>
        </form>
      </section>
    </PageTransition>
  );
}
