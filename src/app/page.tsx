import { HomePage } from "@/components/vlisco/home-page";
import { pageMetadata } from "@/lib/catalogue";

export const metadata = pageMetadata(
  "The Original Prints",
  "Discover Vlisco’s original Dutch wax fabrics, extraordinary new designs and The Sun We Share collection.",
);

export default function Page() {
  return <HomePage />;
}
