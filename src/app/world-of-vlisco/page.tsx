import { EditorialPage } from "@/components/vlisco/editorial-page";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "World of Vlisco",
  "Explore world of Vlisco at Vlisco. Original fabrics, design and shared heritage since 1846.",
);

export default function Page() {
  return <EditorialPage kind="world" />;
}
