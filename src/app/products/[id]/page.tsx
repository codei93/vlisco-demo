import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/vlisco/product-page";
import { pageMetadata, products } from "@/lib/catalogue";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  return pageMetadata(
    product ? `${product.collection} ${product.code}` : "Fabric",
    product
      ? `${product.name} — original Vlisco ${product.collection} fabric.`
      : "Discover original Vlisco fabrics.",
  );
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();
  return <ProductPage key={id} product={product} />;
}
