"use client";

import { useI18n } from "./i18n";

export function InfoPage({
  eyebrow,
  title,
  intro,
  eyebrowEn,
  titleEn,
  introEn,
  ssrLang,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  eyebrowEn?: string;
  titleEn?: string;
  introEn?: string;
  /** 服务端渲染语言（URL 子树语言）；未传时回退客户端 locale（zh|en） */
  ssrLang?: string;
  children: React.ReactNode;
}) {
  const { locale } = useI18n();
  const lang = ssrLang ?? locale;
  const isZh = lang === "zh";
  const L = (zh: string, en: string) => (isZh ? zh : en);
  return (
    <main className="info-page">
      <header className="site-header">
        <a className="brand" href={`/${lang}/`} aria-label="Pixkit"><span className="brand-mark">P</span><span>Pixkit</span></a>
        <nav aria-label={L("信息页导航", "Info navigation")}><a href={`/${lang}/tools/image-format-converter`}>{L("批量处理", "Batch tools")}</a><a href="https://md.aixuno.com">AIXUNO</a></nav>
      </header>
      <article className="info-card">
        <nav className="breadcrumb" aria-label={L("面包屑导航", "Breadcrumb")}><a href={`/${lang}/`}>{L("首页", "Home")}</a><span>/</span><span>{!isZh && titleEn ? titleEn : title}</span></nav>
        <span className="info-eyebrow">{!isZh && eyebrowEn ? eyebrowEn : eyebrow}</span>
        <h1>{!isZh && titleEn ? titleEn : title}</h1>
        <p className="info-intro">{!isZh && introEn ? introEn : intro}</p>
        <div className="info-body">{children}</div>
      </article>
      <footer>
        <span>Pixkit · {L("AIXUNO 旗下图片工具", "AIXUNO image toolkit")}</span>
        <nav aria-label="Aixuno">
          <a href="https://md.aixuno.com/">{L("Markdown 转换", "Markdown")}</a>
          <a href="https://compress.aixuno.com/">{L("文件压缩", "File Compress")}</a>
          <a href="https://pdf.aixuno.com/">{L("PDF 工具", "PDF Tools")}</a>
          <a href="https://bg.aixuno.com/">{L("AI 抠图", "AI Cutout")}</a>
          <a href="https://scan.aixuno.com/">{L("文档扫描", "Document Scan")}</a>
          <a href="https://aixuno.com/">{L("证件照制作", "ID Photo")}</a>
          <a href="https://restore.aixuno.com/">{L("老照片修复", "Photo Restore")}</a>
          <a href="https://watermark.aixuno.com/">{L("视频去水印", "Watermark Remover")}</a>
          <a href="https://devtools.aixuno.com/">{L("效率工具箱", "Devtools")}</a>
        </nav>
        <nav>
          <a href={`/${lang}/about`}>{L("关于", "About")}</a>
          <a href={`/${lang}/contact`}>{L("联系", "Contact")}</a>
          <a href={`/${lang}/privacy`}>{L("隐私", "Privacy")}</a>
          <a href={`/${lang}/terms`}>{L("条款", "Terms")}</a>
          <a href={`/${lang}/disclaimer`}>{L("免责声明", "Disclaimer")}</a>
          <a href={`/${lang}/changelog`}>{L("更新记录", "Changelog")}</a>
        </nav>
      </footer>
    </main>
  );
}
