import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { absoluteUrl } from "@/app/site-config";
import { GUIDE_LIST_PATH, getGuideBySlug, guideCopy } from "@/app/guides/guide-data";
import { GUIDE_BODIES } from "@/app/guides/bodies";
import { GuideArticle } from "@/app/guides/guide-article";
import { routing } from "@/i18n/routing";

type Params = Promise<{ locale: string }>;

/**
 * Per-slug guide page factory. Each concrete route file re-exports the
 * generated members, which keeps explicit (non-dynamic) route paths —
 * vinext's static export mis-renders nested dynamic [slug] routes under
 * [locale], so guides use one file per slug instead.
 */
export function createGuidePage(slug: string) {
  const guide = getGuideBySlug(slug);
  const body = GUIDE_BODIES[slug];

  const generateStaticParams = () =>
    routing.locales.map((locale) => ({ locale }));

  const generateMetadata = async ({ params }: { params: Params }): Promise<Metadata> => {
    const { locale } = await params;
    if (!guide) return {};
    const copy = guideCopy(guide, locale);
    const url = absoluteUrl(`/${locale}/guides/${slug}/`);
    const ogLocale =
      locale === "zh" ? "zh_CN" :
      locale === "ko" ? "ko_KR" :
      locale === "ja" ? "ja_JP" :
      locale === "fr" ? "fr_FR" :
      locale === "de" ? "de_DE" : "en_US";

    return {
      title: { absolute: `${copy.title}｜Pixkit` },
      description: copy.description,
      alternates: {
        canonical: url,
        languages: {
          "zh-CN": absoluteUrl(`/zh${GUIDE_LIST_PATH}/${slug}/`),
          en: absoluteUrl(`/en${GUIDE_LIST_PATH}/${slug}/`),
          ko: absoluteUrl(`/ko${GUIDE_LIST_PATH}/${slug}/`),
          ja: absoluteUrl(`/ja${GUIDE_LIST_PATH}/${slug}/`),
          fr: absoluteUrl(`/fr${GUIDE_LIST_PATH}/${slug}/`),
          de: absoluteUrl(`/de${GUIDE_LIST_PATH}/${slug}/`),
          "x-default": absoluteUrl(`/zh${GUIDE_LIST_PATH}/${slug}/`),
        },
      },
      openGraph: {
        title: `${copy.title}｜Pixkit`,
        description: copy.description,
        type: "article",
        siteName: "Pixkit",
        locale: ogLocale,
        url,
        images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630 }],
      },
      twitter: {
        card: "summary_large_image",
        title: `${copy.title}｜Pixkit`,
        description: copy.description,
        images: [absoluteUrl("/og.png")],
      },
    };
  };

  const Page = async ({ params }: { params: Params }) => {
    const { locale } = await params;
    if (!guide || !body) notFound();
    setRequestLocale(locale);
    const isZh = locale === "zh";
    const faq = isZh ? body.faqZh : body.faqEn;
    return (
      <GuideArticle guide={guide} locale={locale} faq={faq}>
        {isZh ? <body.BodyZh locale={locale} /> : <body.BodyEn locale={locale} />}
      </GuideArticle>
    );
  };

  return { generateStaticParams, generateMetadata, Page };
}
