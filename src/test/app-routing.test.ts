import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../app");

function collectRouteRoots(base: string): string[] {
  const roots = [base];
  for (const entry of readdirSync(base, { withFileTypes: true })) {
    if (entry.isDirectory() && entry.name.startsWith("(") && entry.name.endsWith(")")) {
      roots.push(path.join(base, entry.name));
    }
  }
  return roots;
}

const routeRoots = [
  ...collectRouteRoots(appDirectory),
  ...collectRouteRoots(path.join(appDirectory, "[locale]")),
];

const appRoutes = [
  "page.tsx",
  "accessories/page.tsx",
  "bestsellers/page.tsx",
  "collections/page.tsx",
  "collections/[slug]/page.tsx",
  "lookbooks/page.tsx",
  "new-designs/page.tsx",
  "our-story/page.tsx",
  "products/page.tsx",
  "products/[id]/page.tsx",
  "support/page.tsx",
  "world-of-vlisco/page.tsx",
  "account/page.tsx",
  "account/profile/page.tsx",
  "account/addresses/page.tsx",
  "account/orders/page.tsx",
  "account/orders/[orderId]/page.tsx",
];

describe("Next.js App Router routes", () => {
  for (const routeFile of appRoutes) {
    it(`defines ${routeFile}`, () => {
      assert.equal(routeRoots.some((root) => existsSync(path.join(root, routeFile))), true);
    });
  }
});
