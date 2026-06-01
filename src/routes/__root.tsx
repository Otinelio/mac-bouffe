import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { CartFab } from "@/components/CartFab";
import { CartProvider } from "@/context/CartContext";
import { OrdersProvider } from "@/context/OrdersContext";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-yellow">404</h1>
        <p className="mt-3 font-ui uppercase text-cream/80">Page introuvable</p>
        <Link to="/" className="mt-6 inline-flex bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-11 rounded-full items-center">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-charcoal px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-yellow">Une erreur est survenue</h1>
        <p className="mt-2 text-cream/80 font-body">Réessayez ou revenez à l'accueil.</p>
        <div className="mt-6 flex gap-2 justify-center">
          <button onClick={() => { router.invalidate(); reset(); }} className="bg-yellow text-charcoal font-ui font-bold uppercase px-5 h-11 rounded-full">Réessayer</button>
          <a href="/" className="border border-cream/50 text-cream font-ui font-bold uppercase px-5 h-11 rounded-full inline-flex items-center">Accueil</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#F4C400" },
      { title: "MAC BOUFFE — Le goût de la rue" },
      { name: "description", content: "Burgers, frites & box meals qui font fondre. Mange bien. Mange vite. Mange Mac." },
      { property: "og:title", content: "MAC BOUFFE — Le goût de la rue" },
      { property: "og:description", content: "Street food urbain : smash burgers, frites chargées, box meals." },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isStandalone =
    path.startsWith("/table/") || path.startsWith("/reception") || path.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <OrdersProvider>
          {!isStandalone && <Navbar />}
          <AnimatePresence mode="wait">
            <Outlet key={path} />
          </AnimatePresence>
          {!isStandalone && <Footer />}
          {!isStandalone && <CartDrawer />}
          {!isStandalone && <CartFab />}
        </OrdersProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}
