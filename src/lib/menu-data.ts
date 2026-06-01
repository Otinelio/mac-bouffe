export type Badge = "Populaire" | "Nouveau" | "Best-seller" | "Halal" | "Végétarien" | "Bon plan" | "Épicé";
export type Category = "Burgers" | "Frites & Snacks" | "Box Meals" | "Boissons" | "Sauces";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  badges?: Badge[];
  image: string;
  available?: boolean;
}

const img = (q: string) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=900&q=80`;

export const DEFAULT_MENU: MenuItem[] = [
  // Burgers
  { id: "classic-mac", name: "Le Classic Mac", description: "Steak haché 180g, cheddar fondu, salade fraîche, tomate, oignons, sauce maison.", price: 2500, category: "Burgers", badges: ["Halal"], image: img("photo-1568901346375-23c9450c58cd") },
  { id: "smash-double", name: "Le Smash Double", description: "Double smash patty 2x120g, double cheddar, cornichons, sauce spéciale Mac.", price: 3500, category: "Burgers", badges: ["Populaire"], image: img("photo-1550547660-d9450f859349") },
  { id: "mac-crispy", name: "Le Mac Crispy", description: "Poulet frit croustillant, coleslaw, pickles, sauce ranch.", price: 3000, category: "Burgers", badges: ["Best-seller"], image: img("photo-1606755962773-d324e0a13086") },
  { id: "veggie-boom", name: "Le Veggie Boom", description: "Galette de légumes, avocat écrasé, tomate, salade, sauce verde.", price: 2500, category: "Burgers", badges: ["Végétarien"], image: img("photo-1525059696034-4967a8e1dca2") },
  { id: "bbq-monster", name: "Le BBQ Monster", description: "Triple patty, lard fumé, oignons caramélisés, sauce BBQ fumée.", price: 4500, category: "Burgers", badges: ["Populaire"], image: img("photo-1565299624946-b28f40a0ae38") },
  { id: "cheese-overflow", name: "Le Cheese Overflow", description: "Smash patty, triple cheddar fondu, fromage à raclette filant, sauce moutarde.", price: 3800, category: "Burgers", badges: ["Nouveau"], image: img("photo-1572802419224-296b0aeee0d9") },

  // Frites
  { id: "frites-classiques", name: "Frites classiques", description: "Dorées, croustillantes, assaisonnées sel et herbes.", price: 800, category: "Frites & Snacks", image: img("photo-1573080496219-bb080dd4f877") },
  { id: "frites-chargees", name: "Frites chargées", description: "Frites + cheddar fondu + bacon + sauce Mac.", price: 1500, category: "Frites & Snacks", badges: ["Populaire"], image: img("photo-1639024471283-03518883512d") },
  { id: "onion-rings", name: "Onion rings x6", description: "Beignets d'oignons croustillants, sauce ranch.", price: 1000, category: "Frites & Snacks", image: img("photo-1639024471283-03518883512d") },
  { id: "nuggets", name: "Nuggets x6", description: "Poulet pané maison, sauce au choix.", price: 1500, category: "Frites & Snacks", image: img("photo-1562967914-608f82629710") },
  { id: "hot-dog", name: "Hot Dog Mac", description: "Saucisse fumée, bun brioché, moutarde, sauce relish.", price: 1800, category: "Frites & Snacks", image: img("photo-1612392062798-2d6dc8742d62") },

  // Box Meals
  { id: "box-classic", name: "Box Classic", description: "1 burger Classic Mac + frites classiques + 1 boisson.", price: 3500, category: "Box Meals", badges: ["Best-seller"], image: img("photo-1561758033-d89a9ad46330") },
  { id: "box-smash", name: "Box Smash", description: "1 Smash Double + frites chargées + 1 boisson.", price: 4500, category: "Box Meals", badges: ["Populaire"], image: img("photo-1586816001966-79b736744398") },
  { id: "box-crispy", name: "Box Crispy", description: "1 Mac Crispy + onion rings + 1 boisson.", price: 4000, category: "Box Meals", image: img("photo-1513185158878-8d8c2a2a3da3") },
  { id: "box-monster", name: "Box Monster", description: "1 BBQ Monster + frites classiques + 1 boisson.", price: 5500, category: "Box Meals", image: img("photo-1610614819513-58e34989848b") },
  { id: "box-family", name: "Box Family", description: "4 Classic Mac + 2 frites classiques + 4 boissons.", price: 12000, category: "Box Meals", badges: ["Bon plan"], image: img("photo-1626700051175-6818013e1d4f") },

  // Boissons
  { id: "coca", name: "Coca-Cola 33cl", description: "", price: 500, category: "Boissons", image: img("photo-1554866585-cd94860890b7") },
  { id: "fanta", name: "Fanta Orange 33cl", description: "", price: 500, category: "Boissons", image: img("photo-1624517452488-04869289c4ca") },
  { id: "sprite", name: "Sprite 33cl", description: "", price: 500, category: "Boissons", image: img("photo-1690987475157-71a3ddc09f1f") },
  { id: "shake-vanille", name: "Milkshake Vanille", description: "Onctueux et crémeux.", price: 1500, category: "Boissons", image: img("photo-1568901346375-23c9450c58cd") },
  { id: "shake-choco", name: "Milkshake Chocolat", description: "Chocolat noir intense.", price: 1500, category: "Boissons", image: img("photo-1572490122747-3968b75cc699") },
  { id: "shake-fraise", name: "Milkshake Fraise", description: "Fruité et frais.", price: 1500, category: "Boissons", image: img("photo-1488477181946-6428a0291777") },
  { id: "gingembre", name: "Jus de Gingembre Maison", description: "Fait maison, vif et épicé.", price: 800, category: "Boissons", image: img("photo-1556679343-c7306c1976bc") },
  { id: "eau", name: "Eau Minérale 50cl", description: "", price: 300, category: "Boissons", image: img("photo-1559839734-2b71ea197ec2") },

  // Sauces
  { id: "sauce-mac", name: "Sauce Mac Maison", description: "Signature, légèrement fumée.", price: 500, category: "Sauces", image: img("photo-1607118750409-9a142f6f5f54") },
  { id: "sauce-bbq", name: "Sauce BBQ Fumée", description: "BBQ artisanale.", price: 500, category: "Sauces", image: img("photo-1607118750409-9a142f6f5f54") },
  { id: "sauce-piquante", name: "Sauce Piquante Maison", description: "Pour les courageux.", price: 500, category: "Sauces", badges: ["Épicé"], image: img("photo-1607118750409-9a142f6f5f54") },
  { id: "sauce-ranch", name: "Ranch Crémeux", description: "Classique et frais.", price: 500, category: "Sauces", image: img("photo-1607118750409-9a142f6f5f54") },
];

export const CATEGORIES: Category[] = ["Burgers", "Frites & Snacks", "Box Meals", "Boissons", "Sauces"];

const MENU_KEY = "macbouffe.menu.v1";

export function loadMenu(): MenuItem[] {
  if (typeof window === "undefined") return DEFAULT_MENU;
  try {
    const raw = localStorage.getItem(MENU_KEY);
    if (!raw) return DEFAULT_MENU;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_MENU;
  }
}
export function saveMenu(items: MenuItem[]) {
  localStorage.setItem(MENU_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("macbouffe:menu"));
}
