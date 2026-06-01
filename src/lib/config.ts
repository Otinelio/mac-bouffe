// MAC BOUFFE — central runtime config (editable in Admin)
export const DEFAULT_CONFIG = {
  whatsappNumber: "+221770000000", // change me
  restaurantName: "MAC BOUFFE",
  tagline: "Mange bien. Mange vite. Mange Mac.",
  receptionPin: "9999",
  adminPin: "9999",
  address: "Av. Cheikh Anta Diop, Dakar",
  phone: "+221 77 000 00 00",
  instagram: "https://instagram.com/macbouffe",
  facebook: "https://facebook.com/macbouffe",
  tiktok: "https://tiktok.com/@macbouffe",
};

const KEY = "macbouffe.settings.v1";

export type AppConfig = typeof DEFAULT_CONFIG;

export function getConfig(): AppConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}
export function setConfig(patch: Partial<AppConfig>) {
  const next = { ...getConfig(), ...patch };
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("macbouffe:config"));
  return next;
}

export function whatsappUrl(message: string) {
  const phone = getConfig().whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function formatFCFA(n: number) {
  return new Intl.NumberFormat("fr-FR").format(n);
}
