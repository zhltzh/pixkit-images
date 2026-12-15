import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ImageWorkbench } from "@/app/workbench";
import {
  getTaskPage,
  getTaskPages,
  getToolContent,
  normalizeLocale,
} from "@/app/i18n-content";
import { toolIdFromSlug, toolIds, type ToolId } from "@/app/tool-content";
import { absoluteUrl } from "@/app/site-config";
import { routing } from "@/i18n/routing";

type ToolPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => [
    ...toolIds.map((id) => ({ locale, slug: getToolContent(id, locale).slug })),
    ...getTaskPages(locale).map((page) => ({ locale, slug: page.slug })),
  ]);
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const toolId = toolIdFromSlug(slug);
  const taskPage = getTaskPage(slug, locale);
  if (!toolId && !taskPage) return {};
  const content = toolId
    ? getToolContent(toolId, locale)
    : taskPage!.content;
  const canonical = absoluteUrl(`/${locale}/tools/${content.slug}`);

  return {
    title: `${content.metaTitle} · Pixkit`,
    description: content.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl(`/zh/tools/${content.slug}`),
        en: absoluteUrl(`/en/tools/${content.slug}`),
        ko: absoluteUrl(`/ko/tools/${content.slug}`),
        ja: absoluteUrl(`/ja/tools/${content.slug}`),
        fr: absoluteUrl(`/fr/tools/${content.slug}`),
        de: absoluteUrl(`/de/tools/${content.slug}`),
        "x-default": absoluteUrl(`/zh/tools/${content.slug}`),
      },
    },
    openGraph: {
      title: `${content.metaTitle} · Pixkit`,
      description: content.description,
      type: "website",
      siteName: "Pixkit",
      locale:
        locale === "zh" ? "zh_CN" :
        locale === "ko" ? "ko_KR" :
        locale === "ja" ? "ja_JP" :
        locale === "fr" ? "fr_FR" :
        locale === "de" ? "de_DE" : "en_US",
      url: canonical,
      images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${content.metaTitle} · Pixkit`,
      description: content.description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);

  const toolId = toolIdFromSlug(slug) as ToolId | undefined;
  const taskPage = getTaskPage(slug, locale);
  if (!toolId && !taskPage) notFound();

  if (taskPage) {
    return (
      <ImageWorkbench
        initialTool={taskPage.tool}
        initialFormat={taskPage.initialFormat}
        pageContent={taskPage.content}
      />
    );
  }
  return (
    <ImageWorkbench
      initialTool={toolId!}
      pageContent={getToolContent(toolId!, locale)}
    />
  );
}
