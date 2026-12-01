"use client";

import { useState, type ReactNode } from "react";
import { LocalizedLink as Link } from "./localized-link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  Search,
  ShoppingBag,
  UserRound,
  Globe2,
  ChevronDown,
  Menu,
  Minus,
  Plus,
  Trash2,
  Instagram,
  Facebook,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import logo from "@/assets/uploaded/logo.asset.json";
import { collections, products, searchProducts } from "@/lib/catalogue";
import { bagSubtotal } from "@/lib/bag";
import { StoreProvider, useStore } from "./store";
import { CheckoutProvider } from "./checkout-store";
import { ProductCard } from "./product-card";
import { locales, stripLocale, switchLocalePath, type Locale } from "@/lib/i18n";
const nav = [
  { label: "New Designs", fr: "Nouveautés", to: "/new-designs" },
  { label: "Products", fr: "Produits", to: "/products" },
  { label: "Collections", fr: "Collections", to: "/collections" },
  { label: "Bestsellers", fr: "Bestsellers", to: "/bestsellers" },
  { label: "Accessories", fr: "Accessoires", to: "/accessories" },
  { label: "Lookbooks", fr: "Lookbooks", to: "/lookbooks" },
  { label: "World of Vlisco", fr: "Le monde Vlisco", to: "/world-of-vlisco" },
  { label: "Our Story", fr: "Notre histoire", to: "/our-story" },
] as const;
function Header() {
  const { bag, setPanel, locale, localeCode, t } = useStore();
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const count = bag.reduce((s, i) => s + i.quantity, 0);
  const path = usePathname();
  const router = useRouter();
  const changeLocale = (next: Locale) => {
    if (next !== localeCode) router.push(switchLocalePath(path, next));
  };
  return (
    <header className="site-header" onMouseLeave={() => setMenu(null)}>
      <div className="announcement">
        {t(
          "ORIGINAL DUTCH WAX PRINTS. EXTRAORDINARY POSSIBILITIES. SINCE 1846.",
          "IMPRIMÉS WAX ORIGINAUX. DES POSSIBILITÉS EXTRAORDINAIRES. DEPUIS 1846.",
        )}
      </div>
      <div className="header-main">
        <div className="header-left">
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-trigger"
            aria-label="Open menu"
            onClick={() => setMobile(true)}
          >
            <Menu strokeWidth={1.3} />
          </Button>
          <Button variant="text" className="locale-trigger" onClick={() => setPanel("locale")}>
            <Globe2 strokeWidth={1.2} />
            <span>{locale.country}</span>
            <ChevronDown className="size-3" />
          </Button>
          <Button variant="text" onClick={() => setPanel("search")} aria-label="Search">
            <Search strokeWidth={1.3} />
            <span className="search-label">{t("Search", "Rechercher")}</span>
          </Button>
        </div>
        <Link href="/" aria-label="Vlisco home" onClick={() => setMenu(null)}>
          <img className="logo" src={logo.url} alt="Vlisco" />
        </Link>
        <div className="header-right">
          <div className="lang-toggle" role="group" aria-label="Language">
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                className="lang-toggle-btn"
                aria-pressed={localeCode === code}
                onClick={() => changeLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <Button
            variant="text"
            className="hidden md:inline-flex"
            onClick={() => setPanel("locale")}
          >
            {locale.currency}
            <ChevronDown className="size-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="account-trigger"
            asChild
            aria-label="My account"
          >
            <Link href="/login">
              <UserRound strokeWidth={1.3} />
            </Link>
          </Button>
          <Button variant="text" asChild aria-label={`Shopping bag (${count})`}>
            <Link href="/cart">
              <ShoppingBag strokeWidth={1.3} />
              <span className="text-xs">({count})</span>
            </Link>
          </Button>
        </div>
      </div>
      <nav className="site-nav" aria-label="Main navigation">
        {nav.map((n) => (
          <Link
            key={n.to}
            href={n.to}
            className="nav-item"
            aria-current={stripLocale(path) === n.to ? "page" : undefined}
            onMouseEnter={() =>
              setMenu(["Products", "Collections"].includes(n.label) ? n.label : null)
            }
            onFocus={() => setMenu(["Products", "Collections"].includes(n.label) ? n.label : null)}
            onClick={() => setMenu(null)}
          >
            {t(n.label, n.fr)}
          </Link>
        ))}
      </nav>
      {menu && (
        <div
          className="mega-menu"
          onKeyDown={(e) => {
            if (e.key === "Escape") setMenu(null);
          }}
        >
          <div className="mega-menu-links">
            <p className="eyebrow">{t("Explore the collections", "Découvrez les collections")}</p>
            {collections.map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                onClick={() => setMenu(null)}
              >
                {c.name}
              </Link>
            ))}
            <Link href="/products" onClick={() => setMenu(null)} className="editorial-link">
              {t("All fabrics", "Tous les tissus")}
              <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mega-menu-images">
            {collections.slice(0, 3).map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                onClick={() => setMenu(null)}
              >
                <img src={c.image} alt={c.name} />
                <p>{c.name}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left" className="store-sheet">
          <SheetTitle>Vlisco</SheetTitle>
          <SheetDescription>{t("The Original Prints", "Les imprimés originaux")}</SheetDescription>
          <nav className="flex flex-col gap-6 mt-8">
            {nav.map((n) => (
              <Link
                href={n.to}
                key={n.to}
                onClick={() => setMobile(false)}
                className="text-lg font-display"
              >
                {t(n.label, n.fr)}
              </Link>
            ))}
          </nav>
          <Button
            variant="text"
            className="mt-auto justify-start"
            onClick={() => {
              setMobile(false);
              setPanel("locale");
            }}
          >
            <Globe2 />
            {locale.country} · {locale.currency}
          </Button>
        </SheetContent>
      </Sheet>
    </header>
  );
}
function Newsletter() {
  const { t } = useStore();
  return (
    <section className="newsletter">
      <div>
        <p className="eyebrow mb-3">{t("A world of inspiration", "Un monde d’inspiration")}</p>
        <h2>{t("Stay in the Vlisco world.", "Entrez dans le monde Vlisco.")}</h2>
        <p>
          {t(
            "New designs, extraordinary stories and a little inspiration.",
            "Nouveautés, histoires extraordinaires et inspiration.",
          )}
        </p>
      </div>
      <div>
        <a
          href="https://vlisco.com/pages/newsletter"
          target="_blank"
          rel="noreferrer"
          className="editorial-link"
        >
          {t("Subscribe to our newsletter", "Inscrivez-vous à notre newsletter")}
          <ArrowRight size={17} />
        </a>
        <p className="mt-5 text-xs">
          {t(
            "Join the official Vlisco newsletter.",
            "Rejoignez la newsletter officielle de Vlisco.",
          )}
        </p>
      </div>
    </section>
  );
}
function Footer() {
  const { setPanel, locale, t } = useStore();
  return (
    <>
      <Newsletter />
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <img src={logo.url} alt="Vlisco" className="w-28 h-16 object-contain mb-5" />
            <p className="text-xs text-muted-foreground leading-7 max-w-56">
              {t(
                "Original fabrics. Extraordinary stories. A shared creative heritage since 1846.",
                "Tissus originaux. Histoires extraordinaires. Un héritage créatif depuis 1846.",
              )}
            </p>
            <div className="flex gap-4 mt-5">
              <a
                href="https://www.instagram.com/vlisco/"
                aria-label="Vlisco Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://www.facebook.com/Vlisco"
                aria-label="Vlisco Facebook"
                target="_blank"
                rel="noreferrer"
              >
                <Facebook size={17} />
              </a>
            </div>
          </div>
          <div>
            <h3>{t("Customer care", "Service client")}</h3>
            <Link href="/support">{t("Contact & support", "Contact & assistance")}</Link>
            <a href="https://vlisco.com/pages/support-faq">
              {t("Shipping & returns", "Livraison & retours")}
            </a>
            <a href="https://vlisco.com/pages/support-faq">
              {t("Frequently asked questions", "Questions fréquentes")}
            </a>
            <a href="https://vlisco.com/pages/store-locator">
              {t("Points of sale", "Points de vente")}
            </a>
          </div>
          <div>
            <h3>{t("World of Vlisco", "Le monde Vlisco")}</h3>
            <Link href="/our-story">{t("Our story", "Notre histoire")}</Link>
            <Link href="/lookbooks">Lookbooks</Link>
            <Link href="/world-of-vlisco">
              {t("Craftsmanship & culture", "Savoir-faire & culture")}
            </Link>
            <a href="https://vlisco.com/pages/wholesale">Wholesale</a>
            <a href="https://vliscodialogues.com/">Vlisco Dialogues</a>
          </div>
          <div>
            <h3>{t("Your preferences", "Vos préférences")}</h3>
            <Button
              variant="text"
              className="text-muted-foreground text-xs normal-case"
              onClick={() => setPanel("locale")}
            >
              <Globe2 />
              {locale.country}
              <ChevronDown />
            </Button>
            <br />
            <Button
              variant="text"
              className="text-muted-foreground text-xs normal-case mt-3"
              onClick={() => setPanel("locale")}
            >
              {locale.language} / {locale.currency}
              <ChevronDown />
            </Button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} Vlisco.{" "}
            {t("All rights reserved.", "Tous droits réservés.")}
          </span>
          <div className="flex gap-5">
            <a href="https://vlisco.com/policies/privacy-policy">Privacy policy</a>
            <a href="https://vlisco.com/policies/terms-of-service">Terms & conditions</a>
            <a href="https://vlisco.com/policies/privacy-policy">Cookies</a>
          </div>
          <span>
            {t(
              "Demonstration store · No payments collected",
              "Boutique de démonstration · Aucun paiement",
            )}
          </span>
        </div>
      </footer>
    </>
  );
}
function Panels() {
  const { bag, setQuantity, panel, setPanel, money, locale, setLocale, t } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [checkout, setCheckout] = useState(false);
  const results = searchProducts(query);
  return (
    <>
      <Sheet
        open={panel === "bag"}
        onOpenChange={(open) => {
          if (!open) {
            setPanel(null);
            setCheckout(false);
          }
        }}
      >
        <SheetContent className="store-sheet">
          <SheetTitle>
            {t("Your shopping bag", "Votre panier")} ({bag.reduce((s, i) => s + i.quantity, 0)})
          </SheetTitle>
          <SheetDescription>
            {t(
              "A little extraordinary, chosen by you.",
              "Un peu d’extraordinaire, choisi par vous.",
            )}
          </SheetDescription>
          <div className="flex-1 overflow-y-auto mt-3">
            {bag.length === 0 ? (
              <div className="py-20 text-center">
                <ShoppingBag className="mx-auto mb-5 size-8" strokeWidth={1} />
                <h3 className="text-2xl mb-5">
                  {t("Your next story awaits.", "Votre prochaine histoire vous attend.")}
                </h3>
                <Button variant="editorial" asChild>
                  <Link href="/new-designs" onClick={() => setPanel(null)}>
                    {t("Discover new designs", "Découvrez les nouveautés")}
                  </Link>
                </Button>
              </div>
            ) : (
              bag.map((item) => {
                const p = products.find((p) => p.id === item.id);
                if (!p) return null;
                return (
                  <div className="bag-item" key={item.id}>
                    <Link href={`/products/${p.id}`} onClick={() => setPanel(null)}>
                      <img src={p.image} alt={p.code} />
                    </Link>
                    <div>
                      <h3>{p.collection}</h3>
                      <p>
                        {p.code} · {p.variant}
                      </p>
                      <div className="flex justify-between items-center">
                        <div className="quantity-control">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Decrease ${p.code}`}
                            onClick={() => setQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus />
                          </Button>
                          <span>{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Increase ${p.code}`}
                            onClick={() => setQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus />
                          </Button>
                        </div>
                        <span className="text-xs">{money(p.price * item.quantity)}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Remove ${p.code}`}
                          onClick={() => setQuantity(item.id, 0)}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          {bag.length > 0 && (
            <div className="border-t pt-5 mt-5">
              <div className="flex justify-between text-sm mb-4">
                <span>{t("Subtotal", "Sous-total")}</span>
                <span>{money(bagSubtotal(bag))}</span>
              </div>
              <p className="text-[10px] text-muted-foreground mb-5">
                {t(
                  "Demo prices captured from Vlisco. Shipping and taxes not included.",
                  "Prix de démonstration relevés sur Vlisco. Hors livraison et taxes.",
                )}
              </p>
              <Button variant="editorial" className="w-full" onClick={() => setCheckout(true)}>
                {t("Checkout", "Commander")}
                <ArrowRight />
              </Button>
              {checkout && (
                <p className="mt-4 text-xs leading-6" role="status">
                  {t(
                    "This is a demonstration bag. No order has been placed and no payment will be taken.",
                    "Ceci est un panier de démonstration. Aucune commande ni aucun paiement ne sera effectué.",
                  )}{" "}
                  <a className="underline" href="https://vlisco.com/collections/new-designs">
                    {t("Shop on official Vlisco", "Acheter sur Vlisco officiel")}
                  </a>
                </p>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
      <Dialog
        open={panel === "search"}
        onOpenChange={(o) => {
          if (!o) setPanel(null);
        }}
      >
        <DialogContent className="max-w-4xl max-h-[85svh] overflow-y-auto rounded-none p-8">
          <DialogTitle className="font-display text-3xl font-normal">
            {t("Find your next inspiration", "Trouvez votre inspiration")}
          </DialogTitle>
          <DialogDescription>
            {t(
              "Search fabrics, collections or product codes.",
              "Recherchez des tissus, collections ou références.",
            )}
          </DialogDescription>
          <div className="flex gap-3 items-center border-b py-3">
            <Search size={19} />
            <input
              aria-label="Search products"
              autoFocus
              className="w-full bg-transparent outline-none text-sm py-2"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Search Vlisco", "Rechercher Vlisco")}
            />
          </div>
          {!query && (
            <div className="flex flex-wrap gap-4">
              {["Super-Wax", "Gold", "Hollandais"].map((s) => (
                <Button variant="text" key={s} onClick={() => setQuery(s)}>
                  {s}
                  <ArrowRight />
                </Button>
              ))}
            </div>
          )}
          <p className="text-xs text-muted-foreground">
            {results.length} {t("designs", "modèles")}
          </p>
          <div
            className="product-grid"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) setPanel(null);
            }}
          >
            {results.map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>
          {results.length === 0 && (
            <p className="py-10 text-center text-sm">
              {t(
                "No designs found. Try a collection name or product code.",
                "Aucun résultat. Essayez une collection ou une référence.",
              )}
            </p>
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={panel === "locale"}
        onOpenChange={(o) => {
          if (!o) setPanel(null);
        }}
      >
        <DialogContent className="rounded-none max-w-md">
          <DialogTitle className="font-display text-3xl font-normal">
            {t("Welcome to Vlisco", "Bienvenue chez Vlisco")}
          </DialogTitle>
          <DialogDescription>
            {t("Your country, language and currency.", "Votre pays, langue et devise.")}
          </DialogDescription>
          <label className="field">
            {t("Country", "Pays")}
            <select
              value={locale.country}
              onChange={(e) => setLocale({ ...locale, country: e.target.value })}
            >
              {[
                "International",
                "United States",
                "Netherlands",
                "France",
                "United Kingdom",
                "Nigeria",
                "Ghana",
                "Côte d’Ivoire",
                "Benin",
                "Togo",
              ].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="field">
            {t("Language", "Langue")}
            <select
              value={locale.language}
              onChange={(e) => {
                const next: Locale = e.target.value === "Français" ? "fr" : "en";
                setPanel(null);
                router.push(switchLocalePath(pathname, next));
              }}
            >
              <option>English</option>
              <option>Français</option>
            </select>
          </label>
          <label className="field">
            {t("Currency", "Devise")}
            <select
              value={locale.currency}
              onChange={(e) => setLocale({ ...locale, currency: e.target.value })}
            >
              {["USD", "EUR", "GBP", "XOF"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <p className="text-[10px] text-muted-foreground">
            {t(
              "Converted prices are illustrative, not live exchange rates.",
              "Conversions indicatives, et non taux de change en direct.",
            )}
          </p>
          <Button variant="editorial" onClick={() => setPanel(null)}>
            {t("Save preferences", "Enregistrer")}
          </Button>
        </DialogContent>
      </Dialog>
      <Dialog
        open={panel === "account"}
        onOpenChange={(o) => {
          if (!o) setPanel(null);
        }}
      >
        <DialogContent className="rounded-none">
          <DialogTitle className="font-display text-3xl font-normal">
            {t("Your Vlisco account", "Votre compte Vlisco")}
          </DialogTitle>
          <DialogDescription>
            {t(
              "Manage your account and orders on the official Vlisco store. This demonstration does not create customer accounts.",
              "Gérez votre compte et vos commandes sur la boutique officielle Vlisco. Cette démonstration ne crée pas de comptes clients.",
            )}
          </DialogDescription>
          <Button asChild variant="editorial">
            <a href="https://vlisco.com/account" target="_blank" rel="noreferrer">
              {t("Continue to Vlisco", "Continuer sur Vlisco")}
              <ArrowRight />
            </a>
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <CheckoutProvider>
      <StoreProvider>
        <a href="#main-content" className="sr-only focus:not-sr-only">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Panels />
      </StoreProvider>
    </CheckoutProvider>
  );
}
