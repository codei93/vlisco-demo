"use client";

import { useState } from "react";
import { fabricProducts as products, collections } from "@/lib/catalogue";
import { ProductCard } from "./product-card";
import { useStore } from "./store";
export function CataloguePage({
  title = "All fabrics",
  subtitle = "Original prints. Extraordinary possibilities.",
  collection,
  hideIntro = false,
}: {
  title?: string;
  subtitle?: string;
  collection?: string;
  hideIntro?: boolean;
}) {
  const { t } = useStore();
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("featured");
  const visible = products.filter(
    (p) =>
      (!collection || p.collection === collection) && (filter === "All" || p.collection === filter),
  );
  const sorted = [...visible].sort((a, b) =>
    sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0,
  );
  return (
    <>
      {!hideIntro && (
        <div className="page-intro">
          <p className="eyebrow">Vlisco · The original prints</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      )}
      <section className="section pt-3">
        <div className="catalogue-toolbar">
          <span>
            {sorted.length} {t("designs", "modèles")}
          </span>
          <div className="flex gap-6">
            <label>
              {t("Collection", "Collection")}{" "}
              <select
                aria-label="Filter collection"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">{t("All fabrics", "Tous les tissus")}</option>
                {[...new Set(products.map((p) => p.collection))].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              {t("Sort", "Trier")}{" "}
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="featured">{t("Featured", "Sélection")}</option>
                <option value="low">{t("Price: low to high", "Prix croissant")}</option>
                <option value="high">{t("Price: high to low", "Prix décroissant")}</option>
              </select>
            </label>
          </div>
        </div>
        <div className="product-grid">
          {sorted.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
        {sorted.length === 0 && (
          <p className="py-16 text-center text-sm text-muted-foreground">
            {t(
              "No designs from this collection are included in the six-product demonstration.",
              "Cette collection ne figure pas dans la sélection de six produits de démonstration.",
            )}
          </p>
        )}
        <p className="text-[10px] text-muted-foreground mt-10">
          {t(
            "Six-product demonstration. Prices captured from the official Vlisco product feed in USD; selected lengths are shown on each product page.",
            "Démonstration de six produits. Prix relevés en USD sur Vlisco ; longueurs indiquées sur chaque fiche.",
          )}
        </p>
      </section>
    </>
  );
}
export function CollectionPage({ slug }: { slug: string }) {
  const c = collections.find((c) => c.slug === slug);
  if (!c)
    return (
      <div className="page-intro">
        <h1>Collection not found</h1>
      </div>
    );
  return (
    <>
      <div className="campaign-band">
        <img src={c.image} alt={`${c.name} collection`} />
        <div className="campaign-copy">
          <p className="eyebrow">The original prints</p>
          <h1 className="text-6xl font-display mb-6">{c.name}</h1>
          <p>{c.description}</p>
          <a
            href={`https://vlisco.com/${slug === "radiance" ? "pages" : "collections"}/${slug}`}
            className="editorial-link"
          >
            Explore on official Vlisco
          </a>
        </div>
      </div>
      <CataloguePage title={c.name} subtitle={c.description} collection={c.name} hideIntro />
    </>
  );
}
