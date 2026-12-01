"use client";

import { LocalizedLink as Link } from "./localized-link";
import { Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Product, collections } from "@/lib/catalogue";
import { useStore } from "./store";
export function ProductCard({ product }: { product: Product }) {
  const { add, money, t } = useStore();
  return (
    <article className="product-card">
      <div className="product-photo">
        <Link href={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={`${product.collection} ${product.code} — ${product.name}`}
            loading="lazy"
          />
        </Link>
        <span className="product-tag">{product.kind === "accessory" ? t("ACCESSORY", "ACCESSOIRE") : t("NEW DESIGN", "NOUVEAU")}</span>
        <Button
          variant="ghost"
          size="icon"
          className="quick-add"
          title={t("Add to bag", "Ajouter au panier")}
          aria-label={`Add ${product.code} to bag`}
          onClick={() => add(product.id)}
        >
          <Plus />
        </Button>
      </div>
      <Link href={`/products/${product.id}`} className="product-info">
        <div>
          <h3>{product.kind === "accessory" ? product.name : product.collection}</h3>
          <p>
            {product.kind === "accessory" ? product.category : product.name} · {product.code}
          </p>
        </div>
        <span className="product-price">{money(product.price)}</span>
      </Link>
    </article>
  );
}
export function CollectionTiles({ all = false }: { all?: boolean }) {
  return (
    <div className="collection-grid">
      {collections.slice(0, all ? 6 : 4).map((c) => (
        <Link
          key={c.slug}
          href={`/collections/${c.slug}`}
          className="collection-tile"
        >
          <div className="collection-image">
            <img src={c.image} alt={`${c.name} — original Vlisco collection`} loading="lazy" />
          </div>
          <div className="collection-caption">
            <h3>{c.name}</h3>
            <ArrowRight strokeWidth={1} />
          </div>
        </Link>
      ))}
    </div>
  );
}
