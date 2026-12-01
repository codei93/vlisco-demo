"use client";

import { useState } from "react";
import { LocalizedLink as Link } from "./localized-link";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { products, type Product } from "@/lib/catalogue";
import { Button } from "@/components/ui/button";
import { useStore } from "./store";
import { ProductCard } from "./product-card";
export function ProductPage({ product }: { product: Product }) {
  const { add, money, t } = useStore();
  const [image, setImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  return (
    <>
      <div className="px-5 md:px-24 pt-7 text-[10px] text-muted-foreground">
        <Link href="/">Vlisco</Link> / <Link href={product.kind === "accessory" ? "/accessories" : "/products"}>{product.kind === "accessory" ? "Accessories" : "Fabrics"}</Link> / {product.code}
      </div>
      <section className="detail-grid">
        <div>
          <img
            src={image}
            alt={`${product.collection} ${product.code}`}
            className="detail-main-image"
          />
          <div className="detail-thumbs">
            {[product.image, ...product.gallery].map((src, i) => (
              <Button
                key={src}
                variant="ghost"
                aria-label={`View product image ${i + 1}`}
                onClick={() => setImage(src)}
              >
                <img src={src} alt={`${product.code} view ${i + 1}`} />
              </Button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{product.collection}</p>
          <h1>{product.name}</h1>
          <p className="text-muted-foreground">{product.code}</p>
          <p className="text-xl mt-5">
            {money(product.price)}{" "}
            <span className="text-xs text-muted-foreground">/ {product.variant}</span>
          </p>
          <p className="detail-description">{product.description.slice(0, 560)}</p>
          <p className="mb-5">
            {t(product.kind === "accessory" ? "Quantity" : "Selected length", product.kind === "accessory" ? "Quantité" : "Longueur sélectionnée")}: {product.variant} ·{" "}
            {product.available
              ? t("In stock in source feed", "Disponible dans la source")
              : t("Sold out on official store · Available to try in demo", "Épuisé sur la boutique officielle · Disponible en démonstration")}
          </p>
          <div className="flex items-center gap-4 mb-7">
            <div className="quantity-control">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Minus />
              </Button>
              <span>{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <Plus />
              </Button>
            </div>
            <Button
              variant="editorial"
              className="flex-1"
              disabled={!product.available && product.kind !== "accessory"}
              onClick={() => add(product.id, quantity)}
            >
              {t("Add to bag", "Ajouter au panier")}
              <ArrowRight />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground">
            {t(
              "Demonstration store. No real order or payment.",
              "Boutique de démonstration. Aucune commande réelle.",
            )}
          </p>
          <details>
            <summary>{t("Product details & craftsmanship", "Détails & savoir-faire")}</summary>
            <p className="pt-4">{product.description}</p>
          </details>
          <details>
            <summary>{t("Delivery & returns", "Livraison & retours")}</summary>
            <p className="pt-4">
              {t(
                "Shipping and returns are not offered by this demonstration. View current details on the official Vlisco website.",
                "Cette démonstration ne propose pas de livraison. Consultez les conditions sur Vlisco officiel.",
              )}
            </p>
            <a href="https://vlisco.com/pages/support-faq" className="underline text-xs">
              Official delivery information
            </a>
          </details>
          <a href={product.source} className="editorial-link mt-7" target="_blank" rel="noreferrer">
            {t("View official product", "Voir le produit officiel")}
            <ArrowRight size={14} />
          </a>
        </div>
      </section>
      <section className="section border-t">
        <div className="section-heading">
          <h2>{t("More to inspire you.", "Encore plus d’inspiration.")}</h2>
          <Link href="/products" className="editorial-link">
            {t("All fabrics", "Tous les tissus")}
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="product-grid">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 3)
            .map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
        </div>
      </section>
    </>
  );
}
