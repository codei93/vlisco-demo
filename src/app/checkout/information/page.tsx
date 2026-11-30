import { CheckoutPage } from "@/components/vlisco/shopping-flow";
import type { CheckoutStep } from "@/components/vlisco/shopping-flow";

const step: CheckoutStep = "information";

export default function Page() {
  return <CheckoutPage step={step} />;
}
