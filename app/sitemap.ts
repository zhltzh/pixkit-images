import type { MetadataRoute } from "next";
import { absoluteUrl } from "./site-config";
import { toolContent, toolIds } from "./tool-content";
import { taskPages } from "./task-content";
import { GUIDES, GUIDE_LIST_PATH } from "./guides/guide-data";

// Static export: this metadata route is emitted as a plain file at build time.
export const dynamic = "force-static";

const LOCALES = ["zh", "en", "ko", "ja", "fr", "de"] as const;

/** hreflang 互指（全部语言都存在的路径） */
function languages(path: string): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of LOCALES) {
    const key = l === "zh" ? "zh-CN" : l;
    map[key] = absoluteUrl(`/${l}${path}`);
  }
  map["x-default"] = absoluteUrl(`/zh${path}`);
  return map;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-01T00:00:00+08:00");
  const entries: MetadataRoute.Sitemap = [];

  // 首页（三语）
  for (const locale of LOCALES) {
    entries.push({
      url: absoluteUrl(`/${locale}/`),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: languages("/") },
    });
  }

  // 工具页 + 任务页（slug 与语言无关，三语同构）
  const toolPaths = [
    ...toolIds.map((id) => `/tools/${toolContent[id].slug}`),
    ...taskPages.map((page) => `/tools/${page.slug}`),
  ];
  for (const path of toolPaths) {
    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(`/${locale}${path}/`),
        lastModified,
        changeFrequency: locale === "zh" ? ("weekly" as const) : ("monthly" as const),
        priority: 0.9,
        alternates: { languages: languages(path) },
      });
    }
  }

  // 支撑页（三语）
  for (const slug of ["about", "privacy", "changelog", "contact", "disclaimer", "terms"]) {
    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(`/${locale}/${slug}/`),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: slug === "about" ? 0.7 : 0.5,
        alternates: { languages: languages(`/${slug}`) },
      });
    }
  }

  // 教程页（中文内容，无语言变体，不参与 hreflang 互指）
  entries.push({
    url: absoluteUrl(`${GUIDE_LIST_PATH}/`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  });
  for (const guide of GUIDES) {
    entries.push({
      url: absoluteUrl(`${GUIDE_LIST_PATH}/${guide.slug}/`),
      lastModified: new Date(guide.dateModified + "T00:00:00+08:00"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    });
  }

  return entries;
}
