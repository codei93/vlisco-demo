"use client";

import { forwardRef, type AnchorHTMLAttributes } from "react";
import Link, { type LinkProps } from "next/link";
import { useParams } from "next/navigation";
import { localeFromParams, localizedHref } from "@/lib/i18n";

type Props = LinkProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

export const LocalizedLink = forwardRef<HTMLAnchorElement, Props>(function LocalizedLink(
  { href, ...props },
  ref,
) {
  const locale = localeFromParams(useParams());
  const localized = typeof href === "string" ? localizedHref(locale, href) : href;
  return <Link ref={ref} href={localized} {...props} />;
});
