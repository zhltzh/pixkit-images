import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // 中文主站，en/ko 为国际化版本，ja/fr/de 对齐主站六语
  locales: ["zh", "en", "ko", "ja", "fr", "de"],
  defaultLocale: "zh",
  // Always-prefixed routes ("/zh/...", "/en/...", "/ko/...") — the only mode
  // compatible with `output: "export"`. The root "/" is a lightweight landing
  // that redirects by browser language.
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
