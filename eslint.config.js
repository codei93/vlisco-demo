import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    files: [
      "src/components/ui/carousel.tsx",
      "src/components/vlisco/checkout-store.tsx",
      "src/components/vlisco/store.tsx",
      "src/hooks/use-mobile.tsx",
    ],
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
  { files: ["src/components/ui/sidebar.tsx"], rules: { "react-hooks/purity": "off" } },
  eslintConfigPrettier,
]);
