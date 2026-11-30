import { SiteShell } from "@/components/vlisco/site-shell";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
