import { EditorialPage } from "@/components/vlisco/editorial-page";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "Customer care",
  "Explore customer care at Vlisco. Original fabrics, design and shared heritage since 1846.",
);

export default function Page() {
  return <EditorialPage kind="support" />;
}
