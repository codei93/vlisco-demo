import { AccessoriesPage } from "@/components/vlisco/accessories-page";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "Accessories",
  "Explore accessories at Vlisco. Original fabrics, design and shared heritage since 1846.",
);

export default function Page() {
  return <AccessoriesPage />;
}
