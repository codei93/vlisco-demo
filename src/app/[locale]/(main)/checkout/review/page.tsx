import { CheckoutPage } from "@/components/vlisco/shopping-flow";
import type { CheckoutStep } from "@/components/vlisco/shopping-flow";

const step: CheckoutStep = "review";

export default function Page() {
  return <CheckoutPage step={step} />;
}
