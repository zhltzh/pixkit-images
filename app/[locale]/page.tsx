import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ImageWorkbench } from "@/app/workbench";
import { getHomeContent, normalizeLocale } from "@/app/i18n-content";
import { absoluteUrl } from "@/app/site-config";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const content = getHomeContent(locale);
  const canonical = absoluteUrl(`/${locale}/`);

  return {
    title: content.metaTitle,
    description: content.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl("/zh/"),
        en: absoluteUrl("/en/"),
        ko: absoluteUrl("/ko/"),
        ja: absoluteUrl("/ja/"),
        fr: absoluteUrl("/fr/"),
        de: absoluteUrl("/de/"),
        "x-default": absoluteUrl("/zh/"),
      },
    },
    openGraph: {
      title: content.metaTitle,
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
      title: content.metaTitle,
      description: content.description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export default async function Home({ params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);

  return <ImageWorkbench homePage pageContent={getHomeContent(locale)} />;
}
