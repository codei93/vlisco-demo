import type { Metadata } from "next";
import { accessories } from "./accessories";
import vls7115_003 from "@/assets/products/vls7115-003.asset.json";
import vls7115_003_0 from "@/assets/products/vls7115-003-0.asset.json";
import vls7115_003_1 from "@/assets/products/vls7115-003-1.asset.json";
import vls7115_003_2 from "@/assets/products/vls7115-003-2.asset.json";
import vls9598_007 from "@/assets/products/vls9598-007.asset.json";
import vls9598_007_0 from "@/assets/products/vls9598-007-0.asset.json";
import vls9598_007_1 from "@/assets/products/vls9598-007-1.asset.json";
import vls9598_007_2 from "@/assets/products/vls9598-007-2.asset.json";
import vls1118_007 from "@/assets/products/vls1118-007.asset.json";
import vls1118_007_0 from "@/assets/products/vls1118-007-0.asset.json";
import vls1118_007_1 from "@/assets/products/vls1118-007-1.asset.json";
import vls1118_007_2 from "@/assets/products/vls1118-007-2.asset.json";
import vls9501_009 from "@/assets/products/vls9501-009.asset.json";
import vls9501_009_0 from "@/assets/products/vls9501-009-0.asset.json";
import vls9501_009_1 from "@/assets/products/vls9501-009-1.asset.json";
import vls9501_009_2 from "@/assets/products/vls9501-009-2.asset.json";
import vlw0120_006 from "@/assets/products/vlw0120-006.asset.json";
import vlw0120_006_0 from "@/assets/products/vlw0120-006-0.asset.json";
import vlw0120_006_1 from "@/assets/products/vlw0120-006-1.asset.json";
import vlw0120_006_2 from "@/assets/products/vlw0120-006-2.asset.json";
import vlw1846_006 from "@/assets/products/vlw1846-006.asset.json";
import vlw1846_006_0 from "@/assets/products/vlw1846-006-0.asset.json";
import vlw1846_006_1 from "@/assets/products/vlw1846-006-1.asset.json";
import vlw1846_006_2 from "@/assets/products/vlw1846-006-2.asset.json";
import grand_super_wax from "@/assets/collections/grand-super-wax.asset.json";
import super_wax from "@/assets/collections/super-wax.asset.json";
import wax_hollandais from "@/assets/collections/wax-hollandais.asset.json";
import satin_royal from "@/assets/collections/satin-royal.asset.json";
import radiance from "@/assets/collections/radiance.asset.json";
import vibe from "@/assets/collections/vibe.asset.json";

export interface Product {
  kind?: "accessory";
  category?: string;
  id: string;
  name: string;
  collection: string;
  code: string;
  price: number;
  variant: string;
  available: boolean;
  description: string;
  source: string;
  image: string;
  gallery: string[];
}
export const fabricProducts: Product[] = [
  {
    ...{
      id: "vls7115-003",
      name: "Gold Glitter Embellished",
      collection: "Grand Super-Wax",
      code: "VLS7115.003",
      price: 72.0,
      variant: "2 yards",
      available: true,
      description:
        "Grand Super-Wax Grand Super-Wax stands out with its rich colours and intricate designs, bringing each detail to life. This exclusive Vlisco fabric is known for its signature shine, created with a delicate layer of sparkles and a unique finishing process. The cotton satin base not only enhances the vibrant colours but also provides a luxurious feel. Each piece showcases the meticulous craftsmanship and design focus that Vlisco is renowned for. Guaranteed Real Dutch Wax Block Print 100% premium quality cotton, satin weave, 140 gr/m\u00b2 Sparkling embellishment is applied to enhance the product's shine Standard fabric width is 120 cm (48\u201d) (fabric shown is 91,4 cm (36\u201d) x 120 cm (48\u201d)",
      source: "https://vlisco.com/products/vls7115-003",
    },
    image: vls7115_003.url,
    gallery: [vls7115_003_0.url, vls7115_003_1.url, vls7115_003_2.url],
  },
  {
    ...{
      id: "vls9598-007",
      name: "Blue Glitter Embellished",
      collection: "Grand Super-Wax",
      code: "VLS9598.007",
      price: 72.0,
      variant: "2 yards",
      available: true,
      description:
        "Grand Super-Wax Grand Super-Wax stands out with its rich colours and intricate designs, bringing each detail to life. This exclusive Vlisco fabric is known for its signature shine, created with a delicate layer of sparkles and a unique finishing process. The cotton satin base not only enhances the vibrant colours but also provides a luxurious feel. Each piece showcases the meticulous craftsmanship and design focus that Vlisco is renowned for. Guaranteed Real Dutch Wax Block Print 100% premium quality cotton, satin weave, 140 gr/m\u00b2 Sparkling embellishment is applied to enhance the product's shine Standard fabric width is 120 cm (48\u201d) (fabric shown is 91,4 cm (36\u201d) x 120 cm (48\u201d)",
      source: "https://vlisco.com/products/vls9598-007",
    },
    image: vls9598_007.url,
    gallery: [vls9598_007_0.url, vls9598_007_1.url, vls9598_007_2.url],
  },
  {
    ...{
      id: "vls1118-007",
      name: "VLS1118.007",
      collection: "Super-Wax",
      code: "VLS1118.007",
      price: 92.0,
      variant: "4 yards",
      available: true,
      description:
        "Super-Wax Introducing Vlisco's innovative duo-colour bubble effect for the very first time, Super-Wax is distinguished by its unique open and expressive design. Created in the 1970s, this fabric features crisp super cotton that combines durability with a subtle, shiny finish. The inventive bubble effect adds a dynamic visual element, making Super-Wax a standout choice. Its high-quality material and expressive design ensure that it remains a timeless and versatile addition to any collection. Guaranteed Real Dutch Wax Block Print 100% premium quality cotton, 130 gr/m\u00b2 Standard fabric width is 120 cm (48\u201d) (fabric shown is 91,4 cm (36\u201d) x 120 cm (48\u201d)",
      source: "https://vlisco.com/products/vls1118-007",
    },
    image: vls1118_007.url,
    gallery: [vls1118_007_0.url, vls1118_007_1.url, vls1118_007_2.url],
  },
  {
    ...{
      id: "vls9501-009",
      name: "VLS9501.009",
      collection: "Super-Wax",
      code: "VLS9501.009",
      price: 128.0,
      variant: "6 yards",
      available: true,
      description:
        "Super-Wax Introducing Vlisco's innovative duo-colour bubble effect for the very first time, Super-Wax is distinguished by its unique open and expressive design. Created in the 1970s, this fabric features crisp super cotton that combines durability with a subtle, shiny finish. The inventive bubble effect adds a dynamic visual element, making Super-Wax a standout choice. Its high-quality material and expressive design ensure that it remains a timeless and versatile addition to any collection. Guaranteed Real Dutch Wax Block Print 100% premium quality cotton, 130 gr/m\u00b2 Standard fabric width is 120 cm (48\u201d) (fabric shown is 91,4 cm (36\u201d) x 120 cm (48\u201d)",
      source: "https://vlisco.com/products/vls9501-009",
    },
    image: vls9501_009.url,
    gallery: [vls9501_009_0.url, vls9501_009_1.url, vls9501_009_2.url],
  },
  {
    ...{
      id: "vlw0120-006",
      name: "Gold Embellished",
      collection: "Wax GlitterGlam",
      code: "VLW0120.006",
      price: 51.0,
      variant: "2 yards",
      available: true,
      description:
        "Wax GlitterGlam Wax Glitter Glam is a luxurious print design on cotton satin, richly embellished from edge-to-edge with shimmering metallics covering 40-60% of the surface. With minimal use of block colours, Wax Glitter Glam is treated with a lustrous finish. Guaranteed Real Dutch Wax Block Print 100% premium quality cotton, satin weave, 140 gr/m\u00b2 Sparkling embellishment, sometimes in two colours, is applied from edge to edge Standard fabric width is 120 cm (48\u201d) (fabric shown is 91,4 cm (36\u201d) x 120 cm (48\u201d)",
      source: "https://vlisco.com/products/vlw0120-006",
    },
    image: vlw0120_006.url,
    gallery: [vlw0120_006_0.url, vlw0120_006_1.url, vlw0120_006_2.url],
  },
  {
    ...{
      id: "vlw1846-006",
      name: "Pink Embellished",
      collection: "Wax Hollandais",
      code: "VLW1846.006",
      price: 44.0,
      variant: "2 yards",
      available: true,
      description:
        "Wax Hollandais A timeless product admired for its rich history, Wax Hollandais is at the heart of Vlisco's classic and meaningful designs. Crafted with premium cotton, this fabric is renowned for its strong and full-bodied feel. First produced in 1852, Wax Hollandais has stood the test of time, maintaining its status as a staple in the world of Vlisco. Its distinctive patterns and high-quality material ensure that it remains a beloved choice for a wide range of applications. Guaranteed Real Dutch Wax Block Print 100% premium quality cotton, 135 gr/m\u00b2 Standard fabric width is 120 cm (48\u201d) (fabric shown is 91,4 cm (36\u201d) x 120 cm (48\u201d)",
      source: "https://vlisco.com/products/vlw1846-006",
    },
    image: vlw1846_006.url,
    gallery: [vlw1846_006_0.url, vlw1846_006_1.url, vlw1846_006_2.url],
  },
];
export const products: Product[] = [...fabricProducts, ...accessories];
export { accessories };
export const collections = [
  {
    slug: "grand-super-wax",
    name: "Grand Super-Wax",
    description:
      "Bold, expressive designs. A luxurious statement in colour, texture and embellishment.",
    image: grand_super_wax.url,
  },
  {
    slug: "super-wax",
    name: "Super-Wax",
    description: "Unmistakable colour and characteristic bubbling. An enduring Vlisco signature.",
    image: super_wax.url,
  },
  {
    slug: "wax-hollandais",
    name: "Wax Hollandais",
    description:
      "Original Dutch wax prints, with distinctive patterns and a story in every detail.",
    image: wax_hollandais.url,
  },
  {
    slug: "satin-royal",
    name: "Satin Royal",
    description: "Lightweight and soft, with a smooth, lustrous finish. Effortless elegance.",
    image: satin_royal.url,
  },
  {
    slug: "radiance",
    name: "Radiance",
    description: "A luminous expression of Vlisco design and extraordinary craftsmanship.",
    image: radiance.url,
  },
  {
    slug: "vibe",
    name: "Vlisco Vibe",
    description: "A fresh expression of colour and original prints.",
    image: vibe.url,
  },
];
export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  return products.filter((p) => `${p.name} ${p.collection} ${p.code}`.toLowerCase().includes(q));
}
export function pageMetadata(title: string, description: string): Metadata {
  const fullTitle = `${title} | Vlisco`;
  return {
    title: fullTitle,
    description,
    openGraph: { title: fullTitle, description, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}
