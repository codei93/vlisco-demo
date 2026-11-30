import { CataloguePage } from "@/components/vlisco/catalogue-page";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "New designs. New possibilities.",
  "Fresh from the Vlisco design studio. Six original prints, a world of inspiration.",
);

export default function Page() {
  return (
    <CataloguePage
      title="New designs. New possibilities."
      subtitle="Fresh from the Vlisco design studio. Six original prints, a world of inspiration."
    />
  );
}
