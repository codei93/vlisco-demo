import { StoreProvider } from "@/components/vlisco/store";
import { CheckoutProvider } from "@/components/vlisco/checkout-store";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <CheckoutProvider>
      <StoreProvider>
        {children}
      </StoreProvider>
    </CheckoutProvider>
  );
}
