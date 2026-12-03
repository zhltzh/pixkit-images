import type { MetadataRoute } from "next";
import { absoluteUrl } from "./site-config";

// Static export: this metadata route is emitted as a plain file at build time.
export const dynamic = "force-static";

const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Amazonbot",
  "Meta-ExternalAgent",
];

const CN_CRAWLERS = [
  "Baiduspider",
  "Baiduspider-mobile",
  "Baiduspider-image",
  "Baiduspider-video",
  "Baiduspider-news",
  "360Spider",
  "HaosouSpider",
  "Sogou web spider",
  "Sogou inst spider",
  "Sogou Pic Spider",
  "YisouSpider",
  "Bytespider",
  "Bingbot",
  "msnbot",
  "Googlebot",
  "Googlebot-Image",
];

const DISALLOWS = ["/api/", "/*?*utm_", "/*?*from="];

// 한국 검색 엔진: Naver(Yeti) / Daum(Daumoa·scoutjet)
const KR_CRAWLERS = ["Yeti", "Daumoa", "scoutjet"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOWS },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOWS })),
      ...CN_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOWS })),
      ...KR_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOWS })),
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: absoluteUrl("/"),
  };
}
