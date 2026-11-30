import { CataloguePage } from "@/components/vlisco/catalogue-page";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "The signature selection.",
  "Six representative original fabrics from the Vlisco design studio.",
);

export default function Page() {
  return (
    <CataloguePage
      title="The signature selection."
      subtitle="Six representative original fabrics from the Vlisco design studio."
    />
  );
}
