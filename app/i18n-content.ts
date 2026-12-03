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

export type ContentLocale = "zh" | "en" | "ko";

export function normalizeLocale(raw: string | undefined): ContentLocale {
  return raw === "en" || raw === "ko" ? raw : "zh";
}

export function getToolContent(toolId: ToolId, locale: ContentLocale): ToolContent {
  if (locale === "ko") return toolContentKo[toolId] ?? toolContent[toolId];
  if (locale === "en") return toolContentEn[toolId] ?? toolContent[toolId];
  return toolContent[toolId];
}

export function getHomeContent(locale: ContentLocale): ToolContent {
  if (locale === "ko") return homeContentKo;
  if (locale === "en") return homeContentEn;
  return homeContent;
}

export function getTaskPages(locale: ContentLocale): TaskPage[] {
  if (locale === "ko") return taskPagesKo;
  if (locale === "en") return taskPagesEn;
  return taskPages;
}

export function getTaskPage(
  slug: string,
  locale: ContentLocale
): TaskPage | undefined {
  return getTaskPages(locale).find((page) => page.slug === slug);
}
