import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/vlisco/catalogue-page";
import { collections, pageMetadata } from "@/lib/catalogue";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find((item) => item.slug === slug);
  return pageMetadata(
    collection?.name ?? "Collection",
    collection?.description ?? "Original Vlisco collections.",
  );
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!collections.some((collection) => collection.slug === slug)) notFound();
  return <CollectionPage slug={slug} />;
}
