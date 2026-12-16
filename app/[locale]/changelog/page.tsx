import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { normalizeLocale } from "@/app/i18n-content";
import { InfoPage } from "@/app/info-page";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/app/site-config";

type PageProps = { params: Promise<{ locale: string }> };

// 页面元数据三语表（zh 为正文案）
const META: Record<string, { title: string; description: string }> = {
  zh: { title: "Pixkit 更新记录｜批量图片工具版本变化", description: "查看 Pixkit 批量图片工具的更新记录：格式转换、图片压缩、裁剪、水印、批量重命名、SEO 优化与浏览器本地处理能力的每次功能新增与修复内容。" },
  en: {"title":"Pixkit Changelog | Batch image tool updates","description":"Track updates to format conversion, compression, cropping, watermarks, SEO and local browser processing."},
  ko: {"title":"Pixkit 업데이트 내역｜이미지 도구 버전 변화","description":"형식 변환, 이미지 압축, 자르기, 워터마크, SEO와 브라우저 로컬 처리 능력의 업데이트 내역을 확인하세요. 배포마다 개선된 기능을 소개합니다."},
  ja: {"title":"Pixkit 更新履歴｜バッチ画像ツールの変更","description":"形式変換・圧縮・クロップ・ウォーターマーク・SEO・ブラウザ内ローカル処理の更新履歴をまとめて確認できます。各リリースで追加された機能と修正内容をすべて掲載しています。"},
  fr: {"title":"Pixkit Journal des modifications | mises à jour des outils image","description":"Suivez les mises à jour : conversion de format, compression, recadrage, filigranes, SEO et traitement local dans le navigateur."},
  de: {"title":"Pixkit Änderungsprotokoll | Updates der Bildwerkzeuge","description":"Verfolgen Sie Updates zu Formatkonvertierung, Komprimierung, Zuschnitt, Wasserzeichen, SEO und lokaler Browser-Verarbeitung."},
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = META[locale];
  const canonical = absoluteUrl(`/${locale}/changelog/`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl("/zh/changelog/"),
        en: absoluteUrl("/en/changelog/"),
        ko: absoluteUrl("/ko/changelog/"),
        ja: absoluteUrl("/ja/changelog/"),
        fr: absoluteUrl("/fr/changelog/"),
        de: absoluteUrl("/de/changelog/"),
        "x-default": absoluteUrl("/zh/changelog/"),
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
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
      title: meta.title,
      description: meta.description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export default async function ChangelogPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);

  return (
    <InfoPage
      ssrLang={locale}
      eyebrow="CHANGELOG"
      title="Pixkit 更新记录"
      intro="记录已经上线的功能和页面变化，让工具说明、搜索内容和实际能力保持一致。"
      eyebrowEn="CHANGELOG"
      titleEn="Pixkit Changelog"
      introEn="Shipped features and page changes, keeping tool docs, search content and real capability in sync."
    >
      {locale === "zh" ? (
        <>
          <section><h2>2026-08-09 · 搜索与内容体系</h2><ul><li>增加 JPG、PNG、WebP 常见格式转换任务页。</li><li>增加批量压缩 JPG 和 1:1 方形裁剪任务页。</li><li>增加关于、隐私和更新记录页面。</li><li>强化 AIXUNO、Pixkit、工具页之间的品牌实体与站内链接。</li><li>明确允许 OAI-SearchBot 抓取公开内容。</li></ul></section>
          <section><h2>2026-08-05 · 首次公开版本</h2><ul><li>上线格式转换、批量压缩、调整尺寸、裁剪旋转和水印命名。</li><li>支持单张下载和 ZIP 下载。</li><li>加入独立工具 URL、FAQ、操作步骤和结构化数据。</li></ul></section>
        </>
      ) : (
        <>
          <section><h2>2026-08-09 · Search and content</h2><ul><li>Added task pages for common JPG/PNG/WebP conversions.</li><li>Added task pages for batch JPG compression and 1:1 square cropping.</li><li>Added About, Privacy and Changelog pages.</li><li>Strengthened brand entities and internal links across AIXUNO, Pixkit and tool pages.</li><li>Explicitly allowed OAI-SearchBot to crawl public content.</li></ul></section>
          <section><h2>2026-08-05 · First public release</h2><ul><li>Launched format conversion, batch compression, resizing, crop & rotate, and watermark & rename.</li><li>Single-file and ZIP downloads supported.</li><li>Added dedicated tool URLs, FAQs, step-by-step guides and structured data.</li></ul></section>
        </>
      )}
    </InfoPage>
  );
}
