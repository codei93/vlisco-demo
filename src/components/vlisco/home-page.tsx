"use client";

import { useRef, useState, useEffect } from "react";
import { LocalizedLink as Link } from "./localized-link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import film from "@/assets/uploaded/hero-video.asset.json";
import poster from "@/assets/uploaded/poster.asset.json";
import campaign from "@/assets/home/campaign.asset.json";
import lookbook from "@/assets/home/lookbook.asset.json";
import archive from "@/assets/home/archive.asset.json";
import vibe from "@/assets/collections/vibe.asset.json";
import { products } from "@/lib/catalogue";
import { CollectionTiles, ProductCard } from "./product-card";
import { useStore } from "./store";
export function HomePage() {
  const { t } = useStore();
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.current?.pause();
    }
  }, []);
  return (
    <>
      <section className="hero" aria-label="Vlisco campaign film">
        {failed && <img className="hero-poster" src={poster.url} alt="Original Vlisco campaign" />}
        <video
          ref={video}
          src={film.url}
          poster={poster.url}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          aria-label="Original Vlisco fashion campaign"
        >
          <img src={poster.url} alt="Vlisco patterned fabric in motion" />
        </video>
        <div className="hero-copy">
          <p className="eyebrow">
            {t("Vlisco · The original prints", "Vlisco · Les imprimés originaux")}
          </p>
          <h1>Vlisco.</h1>
          <p className="hero-subtitle">
            {t(
              "The art of being original. Extraordinary fabrics. Endless possibilities.",
              "L’art d’être original. Tissus extraordinaires. Possibilités infinies.",
            )}
          </p>
          <Button variant="hero" asChild>
            <Link href="/new-designs">
              {t("Discover new designs", "Découvrez les nouveautés")}
              <ArrowRight strokeWidth={1} />
            </Link>
          </Button>
        </div>
        <div className="hero-bottom">
          <span>
            {t("DUTCH CRAFTSMANSHIP. AFRICAN SOUL.", "SAVOIR-FAIRE NÉERLANDAIS. ÂME AFRICAINE.")}
          </span>
          <a href="#discover" aria-label="Discover collections">
            <ArrowDown size={17} strokeWidth={1} />
          </a>
          <span>{t("THE ORIGINAL PRINTS", "LES IMPRIMÉS ORIGINAUX")}</span>
        </div>
      </section>
      <div className="intro-strip">
        <span>{t("DESIGNED IN THE NETHERLANDS", "CRÉÉ AUX PAYS-BAS")}</span>
        <p>
          {t(
            "An original since 1846. A story that is yours to tell.",
            "Original depuis 1846. Une histoire qui vous appartient.",
          )}
        </p>
        <span>{t("WORN AROUND THE WORLD", "PORTÉ DANS LE MONDE ENTIER")}</span>
      </div>
      <section id="discover" className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {t("A world of colour & craftsmanship", "Couleur & savoir-faire")}
            </p>
            <h2>{t("Find your expression.", "Trouvez votre expression.")}</h2>
          </div>
          <Link href="/collections" className="editorial-link">
            {t("Explore collections", "Les collections")}
            <ArrowRight size={15} />
          </Link>
        </div>
        <CollectionTiles />
      </section>
      <section className="section pt-3">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              {t("Fresh from our design studio", "Les nouveautés du studio")}
            </p>
            <h2>{t("New designs. New possibilities.", "Nouveautés. Nouvelles possibilités.")}</h2>
          </div>
          <Link href="/new-designs" className="editorial-link">
            {t("Shop new designs", "Les nouveautés")}
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="product-grid home-products">
          {products.map((p) => (
            <ProductCard product={p} key={p.id} />
          ))}
        </div>
      </section>
      <section className="campaign-band">
        <img
          src={campaign.url}
          alt="The Sun We Share — Vlisco fashion by Imane Ayissi, photographed by Nadine Ijewere"
          loading="lazy"
        />
        <div className="campaign-copy">
          <p className="eyebrow">{t("The new collection", "La nouvelle collection")}</p>
          <h2>{t("The Sun\nWe Share.", "Le soleil\nque nous partageons.")}</h2>
          <p>
            {t(
              "A celebration of the beauty and vibrancy of our iconic sun. From sunrise to sunset, a world of colour unfolds.",
              "Une célébration de la beauté de notre soleil emblématique. Du lever au coucher, un monde de couleurs se révèle.",
            )}
          </p>
          <Button variant="hero" asChild>
            <Link href="/lookbooks">
              {t("Discover the lookbook", "Découvrez le lookbook")}
              <ArrowRight />
            </Link>
          </Button>
          <p className="mt-5 text-[10px]">
            Fashion by Imane Ayissi · Photography by Nadine Ijewere
          </p>
        </div>
      </section>
      <section className="section">
        <div className="editorial-grid">
          <article className="editorial-block">
            <Link href="/collections/vibe">
              <div className="editorial-photo">
                <img
                  src={vibe.url}
                  alt="Original Vlisco Vibe turquoise patterned fabric"
                  loading="lazy"
                />
              </div>
            </Link>
            <p className="eyebrow mt-6">{t("A fresh perspective", "Une nouvelle perspective")}</p>
            <h2>Vlisco Vibe.</h2>
            <p>
              {t(
                "Your energy. Your rhythm. Your print. Discover an expressive new chapter in the world of Vlisco.",
                "Votre énergie. Votre rythme. Votre imprimé. Un nouveau chapitre expressif dans le monde de Vlisco.",
              )}
            </p>
            <Link href="/collections/vibe" className="editorial-link">
              {t("Discover Vlisco Vibe", "Découvrez Vlisco Vibe")}
              <ArrowRight size={15} />
            </Link>
          </article>
          <article className="editorial-block">
            <Link href="/lookbooks">
              <div className="editorial-photo">
                <img
                  src={lookbook.url}
                  alt="Vlisco The Sun We Share original editorial lookbook"
                  loading="lazy"
                />
              </div>
            </Link>
            <p className="eyebrow mt-6">{t("The Vlisco lookbooks", "Les lookbooks Vlisco")}</p>
            <h2>{t("Prints brought to life.", "Les imprimés prennent vie.")}</h2>
            <p>
              {t(
                "Where original design meets extraordinary imagination. Explore the artistry of our latest lookbooks.",
                "Quand le design original rencontre une imagination extraordinaire. Découvrez nos derniers lookbooks.",
              )}
            </p>
            <Link href="/lookbooks" className="editorial-link">
              {t("Explore the lookbooks", "Découvrez les lookbooks")}
              <ArrowRight size={15} />
            </Link>
          </article>
        </div>
      </section>
      <section className="section border-t">
        <div className="editorial-grid items-center">
          <img
            src={archive.url}
            alt="Early days of Vlisco’s design studio — original archive photograph"
            loading="lazy"
            className="w-full"
          />
          <div className="editorial-block md:px-12">
            <p className="eyebrow">{t("Original since 1846", "Original depuis 1846")}</p>
            <h2>
              {t(
                "More than a fabric.\nA shared heritage.",
                "Plus qu’un tissu.\nUn héritage partagé.",
              )}
            </h2>
            <p>
              {t(
                "Born from craftsmanship. Reimagined through generations. Our prints carry stories, meanings and the boundless creativity of the women who wear them.",
                "Nés du savoir-faire. Réinventés au fil des générations. Nos imprimés portent les histoires et la créativité des femmes qui les portent.",
              )}
            </p>
            <Link href="/our-story" className="editorial-link">
              {t("Our story", "Notre histoire")}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
