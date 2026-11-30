import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../app");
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
];


describe("Next.js App Router routes", () => {
  for (const routeFile of appRoutes) {
    it(`defines ${routeFile}`, () => {
      assert.equal(existsSync(path.join(appDirectory, routeFile)), true);
    });
  }
});
