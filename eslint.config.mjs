import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Static export on GitHub Pages: plain <a> navigation is deliberate.
  // next/link client-side routing fetches RSC payloads (e.g. /__next._tree.txt)
  // that do not exist for the locale-root entry page, causing 404s; full-page
  // navigation also lands users on the correct locale-prefixed URLs.
  {
    rules: {
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Local tooling scripts (CommonJS by design):
    "scripts/*.cjs",
  ]),
]);

export default eslintConfig;
