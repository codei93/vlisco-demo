import { CollectionTiles } from "@/components/vlisco/product-card";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "The collections",
  "Discover Grand Super-Wax, Super-Wax, Wax Hollandais, Satin Royal, Radiance and Vlisco Vibe.",
);

export default function Page() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">A world of colour & craftsmanship</p>
        <h1>The collections.</h1>
        <p>Find your expression in the world of original Vlisco prints.</p>
      </div>
      <section className="section">
        <CollectionTiles all />
      </section>
    </>
  );
}
