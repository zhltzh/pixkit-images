import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { absoluteUrl, SITE_URL } from "@/app/site-config";
import { GUIDES, GUIDE_LIST_PATH, guideCopy, guideUrl } from "@/app/guides/guide-data";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const isZh = rawLocale === "zh";
  const url = absoluteUrl(`/${rawLocale}${GUIDE_LIST_PATH}/`);
  const title = isZh ? "图片处理教程 - 免费在线图片工具" : "Image Guides — Free Online Image Tools";
  const description = isZh
    ? "Pixkit 出品的图片处理教程合集：批量改尺寸、压缩到 200KB、JPG/PNG/WebP 互转、裁剪统一比例、加水印与批量重命名，每篇教程都附可直接使用的免费在线工具，照着做即可完成。"
    : "Practical image guides from Pixkit: batch resizing, compressing under 200KB, JPG/PNG/WebP conversion, square cropping, watermarking and batch renaming — every guide pairs steps with a free tool.";
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        "zh-CN": absoluteUrl(`/zh${GUIDE_LIST_PATH}/`),
        en: absoluteUrl(`/en${GUIDE_LIST_PATH}/`),
        ko: absoluteUrl(`/ko${GUIDE_LIST_PATH}/`),
        ja: absoluteUrl(`/ja${GUIDE_LIST_PATH}/`),
        fr: absoluteUrl(`/fr${GUIDE_LIST_PATH}/`),
        de: absoluteUrl(`/de${GUIDE_LIST_PATH}/`),
        "x-default": absoluteUrl(`/zh${GUIDE_LIST_PATH}/`),
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Pixkit",
      locale:
        rawLocale === "zh" ? "zh_CN" :
        rawLocale === "ko" ? "ko_KR" :
        rawLocale === "ja" ? "ja_JP" :
        rawLocale === "fr" ? "fr_FR" :
        rawLocale === "de" ? "de_DE" : "en_US",
      url,
      images: [{ url: absoluteUrl("/og.png"), width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl("/og.png")],
    },
  };
}

export default async function GuidesPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  setRequestLocale(rawLocale);
  const isZh = rawLocale === "zh";
  const L = (zh: string, en: string) => (isZh ? zh : en);

  return (
    <main className="guide-page">
      <header className="site-header">
        <a className="brand" href={`/${rawLocale}/`} aria-label="Pixkit">
          <span className="brand-mark">P</span>
          <span>Pixkit</span>
        </a>
        <nav aria-label={L("主要导航", "Main navigation")}>
          <a href={`/${rawLocale}/tools/image-format-converter`}>
            {L("图片工具", "Image Tools")}
          </a>
          <span className="privacy-pill">
            {L("● 图片不离开设备", "● Images never leave your device")}
          </span>
        </nav>
      </header>

      <section className="guide-article" aria-labelledby="guides-title">
        <nav className="breadcrumb guide-crumb" aria-label={L("面包屑导航", "Breadcrumb")}>
          <a href={`/${rawLocale}/`}>{L("首页", "Home")}</a>
          <span aria-hidden="true">/</span>
          <span>{L("教程", "Guides")}</span>
        </nav>

        <div className="guide-list-intro">
          <span>PIXKIT GUIDES</span>
          <h1 id="guides-title">{L("图片处理教程", "Image Guides")}</h1>
          <p>
            {L(
              "每个问题都给出可以直接照做的步骤，并配好对应的免费工具。全部在浏览器本地处理，图片不上传服务器。",
              "Every guide gives steps you can follow right away, with a matching free tool. Everything runs locally in your browser — images never touch a server."
            )}
          </p>
        </div>

        <div className="guide-grid-cards">
          {GUIDES.map((guide) => {
            const copy = guideCopy(guide, rawLocale);
            return (
              <a key={guide.slug} href={`/${rawLocale}${guideUrl(rawLocale, guide.slug)}`} className="guide-card">
                <h2>{copy.title}</h2>
                <p>{copy.summary}</p>
                <div className="guide-card-foot">
                  <span>
                    {L("对应工具：", "Tool: ")}
                    {copy.toolName}
                  </span>
                  <b>{L("阅读 →", "Read →")}</b>
                </div>
              </a>
            );
          })}
        </div>

        <div className="guide-list-foot">
          <h2>{L("想直接开始处理图片？", "Ready to work on your images?")}</h2>
          <p>
            {L(
              "教程里提到的工具全部免费，无需注册，打开网页就能用。",
              "Every tool in these guides is free, needs no sign-up, and opens ready to use."
            )}
          </p>
          <a href={`/${rawLocale}/tools/image-format-converter`}>
            {L("浏览所有图片工具", "Browse all image tools")}
          </a>
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CollectionPage",
              name: L("图片处理教程", "Image Guides"),
              description: L(
                "Pixkit 出品的图片处理实操教程合集，覆盖批量改尺寸、压缩、格式转换、裁剪、水印与重命名六类任务。",
                "Practical Pixkit guides covering batch resize, compression, format conversion, cropping, watermarks and renaming."
              ),
              url: absoluteUrl(`/${rawLocale}${GUIDE_LIST_PATH}/`),
              inLanguage: isZh ? "zh-CN" : rawLocale,
              isPartOf: { "@type": "WebSite", name: "Pixkit", url: SITE_URL },
              hasPart: GUIDES.map((guide) => {
                const copy = guideCopy(guide, rawLocale);
                return {
                  "@type": "Article",
                  headline: copy.title,
                  description: copy.description,
                  url: absoluteUrl(`/${rawLocale}${guideUrl(rawLocale, guide.slug)}`),
                  datePublished: guide.datePublished,
                  dateModified: guide.dateModified,
                };
              }),
            }),
          }}
        />
      </section>

      <footer className="guide-footer">
        <span>
          Pixkit ·{" "}
          <a href="https://md.aixuno.com">{L("AIXUNO 旗下图片工具", "AIXUNO image toolkit")}</a>
        </span>
        <nav aria-label="Aixuno">
          <a href="https://md.aixuno.com/">{L("Markdown 转换", "Markdown")}</a>
          <a href="https://compress.aixuno.com/">{L("文件压缩", "File Compress")}</a>
          <a href="https://pdf.aixuno.com/">{L("PDF 工具", "PDF Tools")}</a>
          <a href="https://bg.aixuno.com/">{L("AI 抠图", "AI Cutout")}</a>
          <a href="https://scan.aixuno.com/">{L("文档扫描", "Document Scan")}</a>
          <a href="https://restore.aixuno.com/">{L("老照片修复", "Photo Restore")}</a>
          <a href="https://watermark.aixuno.com/">{L("视频去水印", "Watermark Remover")}</a>
        </nav>
        <nav aria-label={L("站点信息", "Site")}>
          <a href={`/${rawLocale}${GUIDE_LIST_PATH}`}>{L("教程", "Guides")}</a>
          <a href={`/${rawLocale}/about`}>{L("关于", "About")}</a>
          <a href={`/${rawLocale}/contact`}>{L("联系", "Contact")}</a>
          <a href={`/${rawLocale}/privacy`}>{L("隐私", "Privacy")}</a>
          <a href={`/${rawLocale}/terms`}>{L("条款", "Terms")}</a>
          <a href={`/${rawLocale}/disclaimer`}>{L("免责声明", "Disclaimer")}</a>
          <a href={`/${rawLocale}/changelog`}>{L("更新记录", "Changelog")}</a>
        </nav>
      </footer>
    </main>
  );
}
