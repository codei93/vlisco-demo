import type { Metadata } from "next";
import { SiteShell } from "@/components/vlisco/site-shell";
import "@/styles.css";

export const metadata: Metadata = {
  title: "Vlisco — The Original Prints",
  description:
    "Discover the world of Vlisco. Original Dutch wax fabrics, extraordinary design and a shared creative heritage since 1846.",
  authors: [{ name: "Vlisco" }],
  openGraph: {
    title: "Vlisco — The Original Prints",
    description: "Original fabrics. Extraordinary possibilities. Discover Vlisco.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
