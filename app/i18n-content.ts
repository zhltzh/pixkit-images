import {
  toolContent,
  homeContent,
  type ToolContent,
  type ToolId,
} from "./tool-content";
import { toolContentKo, homeContentKo } from "./tool-content.ko";
import { toolContentEn, homeContentEn } from "./tool-content.en";
import { taskPagesKo, taskPagesEn } from "./task-content.i18n";
import { taskPages, type TaskPage } from "./task-content";

/**
 * Locale-aware content accessors. zh is canonical (tool-content.ts);
 * ko/en come from the sibling translation tables and fall back to zh.
 */

export type ContentLocale = "zh" | "en" | "ko" | "ja" | "fr" | "de";

export function normalizeLocale(raw: string | undefined): ContentLocale {
  if (raw === "en" || raw === "ko" || raw === "ja" || raw === "fr" || raw === "de") {
    return raw;
  }
  return "zh";
}

// ja/fr/de 尚无专属翻译表：内容回退英文（与 ko 未覆盖条目的回退一致，
// 避免中文正文挂在非中文路由上）
export function getToolContent(toolId: ToolId, locale: ContentLocale): ToolContent {
  if (locale === "ko") return toolContentKo[toolId] ?? toolContent[toolId];
  if (locale === "zh") return toolContent[toolId];
  return toolContentEn[toolId] ?? toolContent[toolId];
}

export function getHomeContent(locale: ContentLocale): ToolContent {
  if (locale === "ko") return homeContentKo;
  if (locale === "zh") return homeContent;
  return homeContentEn;
}

export function getTaskPages(locale: ContentLocale): TaskPage[] {
  if (locale === "ko") return taskPagesKo;
  if (locale === "zh") return taskPages;
  return taskPagesEn;
}

export function getTaskPage(
  slug: string,
  locale: ContentLocale
): TaskPage | undefined {
  return getTaskPages(locale).find((page) => page.slug === slug);
}
