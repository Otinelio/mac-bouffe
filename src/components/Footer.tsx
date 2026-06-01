import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, Music2, Phone } from "lucide-react";
import { getConfig } from "@/lib/config";

export function Footer() {
  const cfg = getConfig();
  return (
    <footer className="bg-charcoal text-cream pt-16 pb-6 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-10">
          <div className="font-display text-4xl text-yellow">MAC BOUFFE</div>
          <p className="font-ui uppercase tracking-widest text-cream/80 mt-2">
            {cfg.tagline}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h4 className="font-display text-2xl text-yellow mb-4">Liens rapides</h4>
            <ul className="space-y-2 font-ui uppercase text-sm">
              <li><Link to="/menu" className="hover:text-yellow">Menu</Link></li>
              <li><Link to="/about" className="hover:text-yellow">À Propos</Link></li>
              <li><Link to="/gallery" className="hover:text-yellow">Galerie</Link></li>
              <li><Link to="/reserve" className="hover:text-yellow">Réserver</Link></li>
              <li><Link to="/contact" className="hover:text-yellow">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-2xl text-yellow mb-4">Horaires & Adresse</h4>
            <ul className="space-y-2 font-body text-sm text-cream/90">
              <li>Lundi – Samedi : 11h00 – 23h00</li>
              <li>Dimanche : 12h00 – 22h00</li>
              <li className="flex items-center gap-2 pt-2"><MapPin size={16} className="text-yellow" /> {cfg.address}</li>
              <li className="flex items-center gap-2"><Phone size={16} className="text-yellow" /> {cfg.phone}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-2xl text-yellow mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href={cfg.instagram} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-card hover:text-yellow transition" aria-label="Instagram"><Instagram /></a>
              <a href={cfg.facebook} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-card hover:text-yellow transition" aria-label="Facebook"><Facebook /></a>
              <a href={cfg.tiktok} target="_blank" rel="noreferrer" className="p-3 rounded-full bg-card hover:text-yellow transition" aria-label="TikTok"><Music2 /></a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-yellow/50 pt-5 text-center text-xs font-ui uppercase tracking-widest text-cream/70">
          © 2025 Mac Bouffe — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
