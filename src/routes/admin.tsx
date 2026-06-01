import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, AreaChart, Area } from "recharts";
import { FileText, LayoutDashboard, ListChecks, LogOut, Plus, Settings, Trash2 } from "lucide-react";
import { PinGate } from "@/components/PinGate";
import { CATEGORIES, DEFAULT_MENU, loadMenu, saveMenu, type Category, type MenuItem } from "@/lib/menu-data";
import { getConfig, setConfig, formatFCFA, DEFAULT_CONFIG } from "@/lib/config";
import { loadOrders } from "@/context/OrdersContext";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

type Tab = "menu" | "orders" | "analytics" | "settings";

function AdminPage() {
  const [auth, setAuth] = useState(false);
  return auth ? <AdminDash /> : <PinGate correctPin={getConfig().adminPin} title="Accès Admin" onSuccess={() => setAuth(true)} />;
}

function AdminDash() {
  const [tab, setTab] = useState<Tab>("menu");
  return (
    <div className="min-h-screen bg-charcoal text-cream flex">
      <aside className="hidden md:flex flex-col w-60 bg-card border-r border-yellow/30 p-5 gap-2 sticky top-0 h-screen">
        <div className="font-display text-yellow text-2xl mb-4">ADMIN</div>
        {([
          { id: "menu", label: "Menu", Icon: ListChecks },
          { id: "orders", label: "Commandes", Icon: FileText },
          { id: "analytics", label: "Analytics", Icon: LayoutDashboard },
          { id: "settings", label: "Paramètres", Icon: Settings },
        ] as { id: Tab; label: string; Icon: any }[]).map(({ id, label, Icon }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`text-left px-4 h-11 rounded-2xl font-ui uppercase text-sm inline-flex items-center gap-2 ${
              tab === id ? "bg-yellow text-charcoal" : "text-cream hover:bg-charcoal"
            }`}>
            <Icon size={16} /> {label}
          </button>
        ))}
        <button onClick={() => location.reload()} className="mt-auto text-cream/70 inline-flex items-center gap-1 text-sm"><LogOut size={14} /> Quitter</button>
      </aside>

      <main className="flex-1 p-5 md:p-8 max-w-full overflow-x-hidden">
        <div className="md:hidden flex gap-2 mb-5 overflow-x-auto">
          {(["menu", "orders", "analytics", "settings"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-4 h-9 rounded-full font-ui uppercase text-xs whitespace-nowrap ${tab === t ? "bg-yellow text-charcoal" : "border border-cream/40 text-cream"}`}>{t}</button>
          ))}
        </div>
        {tab === "menu" && <MenuAdmin />}
        {tab === "orders" && <OrdersAdmin />}
        {tab === "analytics" && <Analytics />}
        {tab === "settings" && <SettingsAdmin />}
      </main>
    </div>
  );
}

function MenuAdmin() {
  const [items, setItems] = useState<MenuItem[]>(loadMenu());
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const update = (next: MenuItem[]) => { setItems(next); saveMenu(next); };
  const toggle = (id: string) => update(items.map((i) => i.id === id ? { ...i, available: i.available === false ? true : false } : i));
  const del = (id: string) => { if (confirm("Supprimer cet article ?")) update(items.filter((i) => i.id !== id)); };
  const save = (it: MenuItem) => {
    const exists = items.some((i) => i.id === it.id);
    update(exists ? items.map((i) => i.id === it.id ? it : i) : [...items, it]);
    setEditing(null);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-4xl text-yellow">GESTION DU MENU</h1>
        <button onClick={() => setEditing({ id: `n-${Date.now()}`, name: "", description: "", price: 0, category: "Burgers", image: "", available: true })}
          className="bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-10 rounded-full inline-flex items-center gap-2"><Plus size={16} /> Ajouter</button>
      </div>
      <div className="space-y-4">
        {CATEGORIES.map((c) => (
          <div key={c}>
            <h2 className="font-ui uppercase text-cream/70 text-sm mb-2">{c}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {items.filter((i) => i.category === c).map((i) => (
                <div key={i.id} className="bg-card rounded-2xl p-4 flex items-center gap-3">
                  <img src={i.image} alt="" className="w-14 h-14 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="font-ui font-bold text-cream truncate">{i.name}</div>
                    <div className="text-yellow font-display text-xl">{formatFCFA(i.price)} FCFA</div>
                  </div>
                  <button onClick={() => toggle(i.id)} className="inline-flex items-center gap-1 text-xs font-ui uppercase">
                    <span className={`w-2 h-2 rounded-full ${i.available === false ? "bg-red" : "bg-green-500"}`} />
                    {i.available === false ? "Épuisé" : "Dispo"}
                  </button>
                  <button onClick={() => setEditing(i)} className="text-cream/70 hover:text-yellow text-xs font-ui uppercase">Éditer</button>
                  <button onClick={() => del(i.id)} className="text-red"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-card rounded-2xl p-6 w-full max-w-md space-y-3">
            <h3 className="font-display text-2xl text-yellow">Éditer l'article</h3>
            <input placeholder="Nom" value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" />
            <textarea placeholder="Description" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="w-full bg-charcoal border border-yellow/30 rounded-xl px-3 py-2 text-cream outline-none resize-none" />
            <input type="number" placeholder="Prix" value={editing.price} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} className="w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" />
            <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value as Category })} className="w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none">
              {CATEGORIES.map((c) => <option key={c} className="bg-charcoal">{c}</option>)}
            </select>
            <input placeholder="URL image" value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} className="w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" />
            <div className="flex gap-2 pt-2">
              <button onClick={() => setEditing(null)} className="flex-1 h-11 rounded-full border border-cream/40 text-cream font-ui uppercase">Annuler</button>
              <button onClick={() => save(editing)} className="flex-1 h-11 rounded-full bg-yellow text-charcoal font-ui font-bold uppercase">Enregistrer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function OrdersAdmin() {
  const [date, setDate] = useState("");
  const [orders, setOrders] = useState(loadOrders());
  useEffect(() => {
    const r = () => setOrders(loadOrders());
    window.addEventListener("macbouffe:orders", r);
    return () => window.removeEventListener("macbouffe:orders", r);
  }, []);
  const filtered = date ? orders.filter((o) => new Date(o.timestamp).toISOString().slice(0, 10) === date) : orders;
  const exportTxt = () => {
    const txt = filtered.map((o) => `[${new Date(o.timestamp).toLocaleString("fr-FR")}] Table ${o.tableNumber} - ${o.customerName}\n${o.items.map((i) => `  ${i.name} x${i.qty}`).join("\n")}\nTotal: ${o.total} FCFA — Status: ${o.status}\n`).join("\n");
    const blob = new Blob([txt], { type: "text/plain" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "commandes.txt"; a.click();
  };
  return (
    <>
      <div className="flex flex-wrap gap-3 items-end justify-between mb-6">
        <h1 className="font-display text-4xl text-yellow">HISTORIQUE</h1>
        <div className="flex items-center gap-2">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="bg-card border border-yellow/30 rounded-xl px-3 h-10 text-cream outline-none" />
          <button onClick={exportTxt} className="bg-yellow text-charcoal font-ui font-bold uppercase px-4 h-10 rounded-full inline-flex items-center gap-1"><FileText size={16} /> Export</button>
        </div>
      </div>
      <div className="bg-card rounded-2xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-cream/70 font-ui uppercase text-xs">
              <th className="text-left p-3">Table</th><th className="text-left p-3">Client</th><th className="text-left p-3">Articles</th><th className="text-right p-3">Total</th><th className="text-left p-3">Heure</th><th className="text-left p-3">Statut</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="border-t border-yellow/10 text-cream font-body">
                <td className="p-3 font-display text-yellow">{o.tableNumber}</td>
                <td className="p-3">{o.customerName}</td>
                <td className="p-3 text-xs">{o.items.map((i) => `${i.name} x${i.qty}`).join(", ")}</td>
                <td className="p-3 text-right font-ui font-bold text-yellow">{formatFCFA(o.total)}</td>
                <td className="p-3 text-xs text-cream/70">{new Date(o.timestamp).toLocaleString("fr-FR")}</td>
                <td className="p-3 text-xs">{o.status}</td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} className="text-center p-10 text-cream/60">Aucune commande.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Analytics() {
  const orders = loadOrders();
  const topItems = useMemo(() => {
    const m = new Map<string, number>();
    orders.forEach((o) => o.items.forEach((i) => m.set(i.name, (m.get(i.name) || 0) + i.qty)));
    return Array.from(m.entries()).map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 8);
  }, [orders]);
  const revenue7d = useMemo(() => {
    const days: { day: string; total: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i); d.setHours(0, 0, 0, 0);
      const end = d.getTime() + 86400000;
      const total = orders.filter((o) => o.timestamp >= d.getTime() && o.timestamp < end).reduce((s, o) => s + o.total, 0);
      days.push({ day: d.toLocaleDateString("fr-FR", { weekday: "short" }), total });
    }
    return days;
  }, [orders]);
  const heatmap = useMemo(() => {
    const h = Array.from({ length: 24 }, (_, hour) => ({ hour: `${hour}h`, count: 0 }));
    orders.forEach((o) => { h[new Date(o.timestamp).getHours()].count++; });
    return h.slice(10, 23);
  }, [orders]);

  return (
    <>
      <h1 className="font-display text-4xl text-yellow mb-6">ANALYTICS</h1>
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="bg-card rounded-2xl p-5">
          <h3 className="font-ui uppercase text-cream/80 text-sm mb-3">Top articles</h3>
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer>
              <BarChart data={topItems} layout="vertical" margin={{ left: 30 }}>
                <XAxis type="number" stroke="#BDB0A0" fontSize={11} />
                <YAxis type="category" dataKey="name" stroke="#BDB0A0" fontSize={11} width={120} />
                <Tooltip contentStyle={{ background: "#1A1A1A", border: "1px solid #F4C400", borderRadius: 12, color: "#FFF5E6" }} />
                <Bar dataKey="qty" radius={6}>
                  {topItems.map((_, i) => <Cell key={i} fill={i % 2 ? "#D62828" : "#F4C400"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-5">
          <h3 className="font-ui uppercase text-cream/80 text-sm mb-3">Chiffre 7 jours</h3>
          <div style={{ width: "100%", height: 280 }}>
            <ResponsiveContainer>
              <AreaChart data={revenue7d}>
                <defs>
                  <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F4C400" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#F4C400" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#BDB0A0" fontSize={11} />
                <YAxis stroke="#BDB0A0" fontSize={11} />
                <Tooltip contentStyle={{ background: "#1A1A1A", border: "1px solid #F4C400", borderRadius: 12, color: "#FFF5E6" }} />
                <Area type="monotone" dataKey="total" stroke="#F4C400" strokeWidth={3} fill="url(#g)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-card rounded-2xl p-5 lg:col-span-2">
          <h3 className="font-ui uppercase text-cream/80 text-sm mb-3">Heures de pointe</h3>
          <div className="flex gap-1.5 items-end h-32">
            {heatmap.map((h) => {
              const max = Math.max(1, ...heatmap.map((x) => x.count));
              const pct = (h.count / max) * 100;
              return (
                <div key={h.hour} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-lg" style={{ height: `${pct || 4}%`, background: h.count > max * 0.6 ? "#D62828" : "#F4C400" }} />
                  <div className="text-[10px] text-cream/60 font-ui">{h.hour}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

function SettingsAdmin() {
  const [cfg, setLocal] = useState(getConfig());
  const [saved, setSaved] = useState(false);
  const [items] = useState(loadMenu());
  const [promo, setPromo] = useState({ itemId: items[0]?.id || "", price: 0 });

  const save = () => { setConfig(cfg); setSaved(true); setTimeout(() => setSaved(false), 1500); };
  const reset = () => { setLocal(DEFAULT_CONFIG); setConfig(DEFAULT_CONFIG); };

  const Field = ({ label, k }: { label: string; k: keyof typeof cfg }) => (
    <label className="block">
      <span className="block text-xs font-ui uppercase text-cream/70 mb-1">{label}</span>
      <input value={cfg[k]} onChange={(e) => setLocal({ ...cfg, [k]: e.target.value })}
        className="w-full bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" />
    </label>
  );

  return (
    <>
      <h1 className="font-display text-4xl text-yellow mb-6">PARAMÈTRES</h1>
      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-card rounded-2xl p-5 space-y-3">
          <h3 className="font-ui uppercase text-cream/80 text-sm">Identité</h3>
          <Field label="Nom du restaurant" k="restaurantName" />
          <Field label="Tagline" k="tagline" />
          <Field label="Adresse" k="address" />
          <Field label="Téléphone" k="phone" />
          <Field label="Numéro WhatsApp (avec +)" k="whatsappNumber" />
        </div>
        <div className="bg-card rounded-2xl p-5 space-y-3">
          <h3 className="font-ui uppercase text-cream/80 text-sm">Sécurité</h3>
          <Field label="PIN Réception (4 chiffres)" k="receptionPin" />
          <Field label="PIN Admin (4 chiffres)" k="adminPin" />
          <h3 className="font-ui uppercase text-cream/80 text-sm pt-3">Réseaux</h3>
          <Field label="Instagram" k="instagram" />
          <Field label="Facebook" k="facebook" />
          <Field label="TikTok" k="tiktok" />
        </div>
        <div className="bg-card rounded-2xl p-5 space-y-3 md:col-span-2">
          <h3 className="font-ui uppercase text-cream/80 text-sm">Offre du jour</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <select value={promo.itemId} onChange={(e) => setPromo({ ...promo, itemId: e.target.value })}
              className="bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none">
              {items.map((i) => <option key={i.id} value={i.id} className="bg-charcoal">{i.name}</option>)}
            </select>
            <input type="number" placeholder="Prix promo" value={promo.price} onChange={(e) => setPromo({ ...promo, price: Number(e.target.value) })}
              className="bg-charcoal border border-yellow/30 rounded-xl px-3 h-11 text-cream outline-none" />
          </div>
          <p className="text-xs text-cream/60 font-body">L'offre s'affiche automatiquement sur la home entre 12h–14h et 18h–21h.</p>
        </div>
      </div>
      <div className="flex gap-3 mt-5">
        <button onClick={save} className="bg-yellow text-charcoal font-ui font-bold uppercase px-6 h-11 rounded-full">Enregistrer</button>
        <button onClick={reset} className="border border-cream/40 text-cream font-ui uppercase px-6 h-11 rounded-full">Réinitialiser</button>
        {saved && <span className="self-center text-green-400 font-ui uppercase text-sm">Enregistré</span>}
      </div>
      <p className="mt-4 text-xs text-cream/50 font-body">{DEFAULT_MENU.length} articles dans le menu par défaut.</p>
    </>
  );
}
