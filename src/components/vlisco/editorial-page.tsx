"use client";

import { LocalizedLink as Link } from "./localized-link";
import { ArrowRight } from "lucide-react";
import campaign from "@/assets/home/campaign.asset.json";
import lookbook from "@/assets/home/lookbook.asset.json";
import archive from "@/assets/home/archive.asset.json";
import { Button } from "@/components/ui/button";
import { useStore } from "./store";
export function EditorialPage({
  kind,
}: {
  kind: "story" | "world" | "lookbooks" | "accessories" | "support";
}) {
  const { t } = useStore();
  if (kind === "support")
    return (
      <>
        <div className="page-intro">
          <p className="eyebrow">Vlisco</p>
          <h1>{t("How can we help?", "Comment vous aider ?")}</h1>
          <p>
            {t(
              "Customer care, delivery information and points of sale.",
              "Service client, livraison et points de vente.",
            )}
          </p>
        </div>
        <div className="story-body">
          <h2 className="text-3xl mb-5">{t("Contact Vlisco", "Contactez Vlisco")}</h2>
          <p>
            For orders, shipping, returns and product enquiries, visit the official Vlisco support
            centre.
          </p>
          <Button variant="editorial" asChild>
            <a href="https://vlisco.com/pages/support-faq">
              Visit customer support
              <ArrowRight />
            </a>
          </Button>
          <h2 className="text-3xl mt-12 mb-5">Points of sale</h2>
          <a href="https://vlisco.com/pages/store-locator" className="editorial-link">
            Find a Vlisco store
            <ArrowRight size={16} />
          </a>
        </div>
      </>
    );
  if (kind === "accessories")
    return (
      <>
        <div className="page-intro">
          <p className="eyebrow">The finishing touch</p>
          <h1>{t("Accessories", "Accessoires")}</h1>
          <p>
            {t(
              "Explore original Vlisco accessories on the official store. The six-product demonstration catalogue is dedicated to fabrics.",
              "Découvrez les accessoires sur la boutique officielle. Cette sélection de six produits est dédiée aux tissus.",
            )}
          </p>
        </div>
        <div className="story-body text-center">
          <img src={lookbook.url} alt="Original Vlisco fashion editorial" loading="lazy" />
          <Button variant="editorial" asChild>
            <a href="https://vlisco.com/collections/accessories">
              Explore official accessories
              <ArrowRight />
            </a>
          </Button>
        </div>
      </>
    );
  if (kind === "lookbooks")
    return (
      <>
        <div className="page-intro">
          <p className="eyebrow">Original design. Extraordinary imagination.</p>
          <h1>{t("The Vlisco lookbooks", "Les lookbooks Vlisco")}</h1>
          <p>
            {t(
              "Prints brought to life through fashion, movement and colour.",
              "Les imprimés prennent vie à travers la mode, le mouvement et la couleur.",
            )}
          </p>
        </div>
        <section className="section">
          <div className="editorial-grid">
            <div className="editorial-block">
              <div className="editorial-photo">
                <img src={campaign.url} alt="The Sun We Share campaign by Nadine Ijewere" />
              </div>
              <h2>The Sun We Share</h2>
              <p>
                Fashion by Imane Ayissi. Photography by Nadine Ijewere. A celebration of the beauty
                and vibrancy of Vlisco’s iconic sun.
              </p>
              <a
                href="https://vlisco.com/pages/lookbook-the-sun-we-share"
                className="editorial-link"
              >
                Explore the original lookbook
                <ArrowRight size={15} />
              </a>
            </div>
            <div className="editorial-block">
              <div className="editorial-photo">
                <img src={lookbook.url} alt="The Sun We Share lookbook" />
              </div>
              <h2>{t("A world of colour.", "Un monde de couleurs.")}</h2>
              <p>
                {t(
                  "From sunrise to sunset, the collection comes alive in glowing gradients and spectral motifs.",
                  "Du lever au coucher du soleil, la collection s’anime de dégradés lumineux et de motifs spectraux.",
                )}
              </p>
              <Link href="/new-designs" className="editorial-link">
                Discover the collection
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">Original since 1846</p>
        <h1>
          {kind === "story"
            ? t("Our story. Your heritage.", "Notre histoire. Votre héritage.")
            : t("The world of Vlisco.", "Le monde de Vlisco.")}
        </h1>
        <p>
          {t(
            "An extraordinary dialogue between craftsmanship, culture and creativity.",
            "Un dialogue extraordinaire entre savoir-faire, culture et créativité.",
          )}
        </p>
      </div>
      <div className="story-body">
        <img src={archive.url} alt="Early days of Vlisco’s design studio" />
        <h2 className="text-4xl mb-6">
          {t("A story woven across generations.", "Une histoire tissée au fil des générations.")}
        </h2>
        <p>
          Founded in 1846, Vlisco is known for its unique printed fabrics, crafted using
          time-honoured methods rooted in the Indonesian wax-based batik technique. Each design is
          infused with imagination, storytelling and a sense of wonder.
        </p>
        <p>
          Designed by international teams in the Netherlands, the prints have become cultural
          treasures embraced and redefined by African women, who imbue them with names, meanings and
          deep cultural significance across West and Central Africa.
        </p>
        <p>
          For nearly 200 years, these fabrics have formed bridges between cultures and time,
          celebrated for their artistry and ingenuity by generations around the world.
        </p>
        <a href="https://vlisco.com/pages/about-vlisco" className="editorial-link">
          Read the official Vlisco story
          <ArrowRight size={15} />
        </a>
      </div>
    </>
  );
}
