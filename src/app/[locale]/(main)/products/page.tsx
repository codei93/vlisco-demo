import { CataloguePage } from "@/components/vlisco/catalogue-page";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "All fabrics",
  "Original prints. Extraordinary possibilities.",
);

export default function Page() {
  return (
    <CataloguePage title="All fabrics" subtitle="Original prints. Extraordinary possibilities." />
  );
}
