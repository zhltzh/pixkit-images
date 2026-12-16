import { absoluteUrl, SITE_URL } from "../site-config";
import { getGuideBySlug, GUIDE_LIST_PATH, guideCopy, guideUrl } from "./guide-data";
import type { GuideMeta } from "./guide-data";

/** 文章内嵌的工具引导按钮 */
export function GuideToolCta({
  href,
  label,
  description,
  locale,
}: {
  href: string;
  label: string;
  description: string;
  locale: string;
}) {
  return (
    <div className="guide-tool-cta">
      <strong>{label}</strong>
      <p>{description}</p>
      <a href={href}>{locale === "zh" ? "立即免费使用 →" : "Use it free now →"}</a>
    </div>
  );
}

export function GuideArticle({
  guide,
  locale,
  faq,
  children,
}: {
  guide: GuideMeta;
  locale: string;
  faq?: { q: string; a: string }[];
  children: React.ReactNode;
}) {
  const isZh = locale === "zh";
  const L = (zh: string, en: string) => (isZh ? zh : en);
  const url = absoluteUrl(`/${locale}/guides/${guide.slug}/`);
  const listUrl = absoluteUrl(`/${locale}${GUIDE_LIST_PATH}/`);
  const copy = guideCopy(guide, locale);
  const related = guide.related
    .map((slug) => getGuideBySlug(slug))
    .filter((item): item is GuideMeta => Boolean(item));

  return (
    <main className="guide-page">
      <header className="site-header">
        <a className="brand" href={`/${locale}/`} aria-label="Pixkit">
          <span className="brand-mark">P</span>
          <span>Pixkit</span>
        </a>
        <nav aria-label={L("主要导航", "Main navigation")}>
          <a href={`/${locale}${GUIDE_LIST_PATH}`}>{L("全部教程", "All guides")}</a>
          <a href={`/${locale}/tools/${guide.toolSlug}`}>{copy.toolName}</a>
          <span className="privacy-pill">
            {L("● 图片不离开设备", "● Images never leave your device")}
          </span>
        </nav>
      </header>

      <article className="guide-article">
        <nav className="breadcrumb guide-crumb" aria-label={L("面包屑导航", "Breadcrumb")}>
          <a href={`/${locale}/`}>{L("首页", "Home")}</a>
          <span aria-hidden="true">/</span>
          <a href={`/${locale}${GUIDE_LIST_PATH}`}>{L("教程", "Guides")}</a>
          <span aria-hidden="true">/</span>
          <span>{copy.title}</span>
        </nav>

        <span className="info-eyebrow">{L("图片处理教程", "PIXKIT GUIDES")}</span>
        <h1>{copy.title}</h1>
        <div className="guide-meta">
          <time dateTime={guide.dateModified}>
            {L("更新于 ", "Updated ")}
            {guide.dateModified}
          </time>
          <span>
            {L("对应工具：", "Tool: ")}
            {copy.toolName}
          </span>
        </div>

        <div className="guide-body">{children}</div>

        {faq && faq.length > 0 && (
          <section className="guide-faq" aria-label={L("常见问题", "FAQ")}>
            <h2>{L("常见问题", "FAQ")}</h2>
            {faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </section>
        )}

        {related.length > 0 && (
          <section className="guide-related" aria-label={L("相关教程", "Related guides")}>
            <h2>{L("相关教程", "Related guides")}</h2>
            <div className="guide-related-list">
              {related.map((item) => {
                const rel = guideCopy(item, locale);
                return (
                  <a key={item.slug} href={`/${locale}${guideUrl(locale, item.slug)}`}>
                    <span>
                      <strong>{rel.title}</strong>
                      <small>{rel.summary}</small>
                    </span>
                    <span aria-hidden="true">→</span>
                  </a>
                );
              })}
            </div>
            <p className="guide-meta" style={{ marginTop: 14 }}>
              <a href={`/${locale}${GUIDE_LIST_PATH}`}>
                {L("查看全部图片处理教程", "Browse all Pixkit guides")}
              </a>
            </p>
          </section>
        )}
      </article>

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
          <a href={`/${locale}${GUIDE_LIST_PATH}`}>{L("教程", "Guides")}</a>
          <a href={`/${locale}/about`}>{L("关于", "About")}</a>
          <a href={`/${locale}/contact`}>{L("联系", "Contact")}</a>
          <a href={`/${locale}/privacy`}>{L("隐私", "Privacy")}</a>
          <a href={`/${locale}/terms`}>{L("条款", "Terms")}</a>
          <a href={`/${locale}/disclaimer`}>{L("免责声明", "Disclaimer")}</a>
          <a href={`/${locale}/changelog`}>{L("更新记录", "Changelog")}</a>
        </nav>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                headline: copy.title,
                description: copy.description,
                url,
                mainEntityOfPage: { "@type": "WebPage", "@id": url },
                image: [absoluteUrl("/og.png")],
                datePublished: guide.datePublished,
                dateModified: guide.dateModified,
                inLanguage: isZh ? "zh-CN" : locale,
                author: { "@type": "Organization", name: "Pixkit", url: SITE_URL },
                publisher: {
                  "@type": "Organization",
                  name: "Pixkit",
                  logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
                },
              },
              ...(faq && faq.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      inLanguage: isZh ? "zh-CN" : locale,
                      mainEntity: faq.map((item) => ({
                        "@type": "Question",
                        name: item.q,
                        acceptedAnswer: { "@type": "Answer", text: item.a },
                      })),
                    },
                  ]
                : []),
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: absoluteUrl(`/${locale}/`),
                  },
                  { "@type": "ListItem", position: 2, name: "Guides", item: listUrl },
                  { "@type": "ListItem", position: 3, name: copy.title, item: url },
                ],
              },
            ],
          }),
        }}
      />
    </main>
  );
}
