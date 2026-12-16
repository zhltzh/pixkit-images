import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { normalizeLocale } from "@/app/i18n-content";
import { InfoPage } from "@/app/info-page";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/app/site-config";

type PageProps = { params: Promise<{ locale: string }> };

// 页面元数据三语表（zh 为正文案）
const META: Record<string, { title: string; description: string }> = {
  zh: { title: "关于 Pixkit｜AIXUNO 旗下本地图片工具", description: "了解 Pixkit 的产品定位、浏览器本地处理方式、支持的图片任务和隐私原则，以及它与 AIXUNO 工具家族 PDF、压缩、Markdown 站点的关系与互链。" },
  en: {"title":"About Pixkit | AIXUNO local image tools","description":"Learn about Pixkit’s positioning, in-browser local processing, supported image tasks and privacy principles."},
  ko: {"title":"Pixkit 소개｜AIXUNO 로컬 이미지 도구","description":"Pixkit의 제품 포지셔닝, 브라우저 로컬 처리 방식, 지원 이미지 작업과 프라이버시 원칙, AIXUNO 도구 패밀리와의 관계를 소개합니다."},
  ja: {"title":"Pixkit について｜AIXUNO のローカル画像ツール","description":"Pixkit のポジショニング、ブラウザ内のローカル処理方式、対応する画像タスクとプライバシー原則、AIXUNO ツールファミリーとの関係をご紹介します。"},
  fr: {"title":"À propos de Pixkit | outils d’image locaux AIXUNO","description":"Découvrez le positionnement de Pixkit, le traitement local dans le navigateur, les tâches d’image prises en charge et les principes de confidentialité."},
  de: {"title":"Über Pixkit | AIXUNO lokale Bildwerkzeuge","description":"Erfahren Sie mehr über Pixkits Positionierung, die lokale Verarbeitung im Browser, unterstützte Bildaufgaben und Datenschutzgrundsätze."},
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = META[locale];
  const canonical = absoluteUrl(`/${locale}/about/`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl("/zh/about/"),
        en: absoluteUrl("/en/about/"),
        ko: absoluteUrl("/ko/about/"),
        ja: absoluteUrl("/ja/about/"),
        fr: absoluteUrl("/fr/about/"),
        de: absoluteUrl("/de/about/"),
        "x-default": absoluteUrl("/zh/about/"),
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

export default async function AboutPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isZh = locale === "zh";
  setRequestLocale(locale);

  return (
    <InfoPage
      ssrLang={locale}
      eyebrow="ABOUT PIXKIT"
      title="关于 Pixkit"
      intro="Pixkit 是 AIXUNO 旗下的浏览器本地批量图片处理工具，帮助用户更简单地完成常见图片任务。"
      eyebrowEn="ABOUT PIXKIT"
      titleEn="About Pixkit"
      introEn="Pixkit is AIXUNO's local, in-browser batch image toolkit — built to make everyday image tasks simpler."
    >
      {isZh ? (
        <>
          <section><h2>我们解决什么问题？</h2><p>Pixkit 专注于批量格式转换、压缩、尺寸调整、裁剪旋转、水印和文件重命名。每个工具都尽量减少中间步骤，让用户添加图片后直接设置参数并下载结果。</p></section>
          <section><h2>为什么采用本地处理？</h2><p>图片解码、Canvas 绘制、格式编码和 ZIP 打包主要在当前浏览器完成。图片不需要上传到 Pixkit 服务器，能够减少上传等待，也降低私人照片、客户素材和未发布作品离开设备的风险。</p></section>
          <section><h2>支持哪些图片格式？</h2><p>主要输入输出格式为 JPG、JPEG、PNG、WebP 和 AVIF；BMP、ICO、SVG 可以作为导入格式转换为常用图片格式。实际 AVIF 导出能力取决于浏览器。</p></section>
          <section><h2>产品与品牌</h2><p>Pixkit 由 AIXUNO 提供。AIXUNO 同时关注 Markdown、PDF、Office 和图片等日常文件处理工作流。我们会持续记录功能变化，并保持工具说明与实际能力一致。</p></section>
        </>
      ) : (
        <>
          <section><h2>What problem do we solve?</h2><p>Pixkit focuses on batch format conversion, compression, resizing, crop & rotate, watermarking and file renaming. Every tool strips away intermediate steps — add images, set the parameters, download the results.</p></section>
          <section><h2>Why local processing?</h2><p>Decoding, canvas drawing, format encoding and ZIP packing all happen inside your current browser. Images never upload to a Pixkit server — no upload waits, and no risk of private photos, client assets or unreleased work ever leaving your device.</p></section>
          <section><h2>Which image formats are supported?</h2><p>The primary input/output formats are JPG, JPEG, PNG, WebP and AVIF; BMP, ICO and SVG can be imported and converted to common image formats. Actual AVIF export capability depends on your browser.</p></section>
          <section><h2>Product & brand</h2><p>Pixkit is built by AIXUNO, the team behind a family of everyday file tools covering Markdown, PDF, Office and images. We keep a public changelog and make sure tool descriptions match actual capabilities.</p></section>
        </>
      )}
    </InfoPage>
  );
}
