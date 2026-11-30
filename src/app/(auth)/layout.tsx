import type { ReactNode } from "react";
import { StoreProvider } from "@/components/vlisco/store";
import { CheckoutProvider } from "@/components/vlisco/checkout-store";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <CheckoutProvider>
      <StoreProvider>
        <a href="#main-content" className="sr-only focus:not-sr-only">
          Skip to content
        </a>
        <main id="main-content">{children}</main>
      </StoreProvider>
    </CheckoutProvider>
  );
}
