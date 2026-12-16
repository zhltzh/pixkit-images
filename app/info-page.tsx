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
  const { locale, t } = useI18n();
  const lang = ssrLang ?? locale;
  const en = lang !== "zh";
  return (
    <main className="info-page">
      <header className="site-header">
        <a className="brand" href={`/${locale}/`} aria-label="Pixkit 首页"><span className="brand-mark">P</span><span>Pixkit</span></a>
        <nav aria-label="信息页导航"><a href={`/${locale}/tools/image-format-converter`}>{t("nav_tools")}</a><a href="https://md.aixuno.com">AIXUNO</a></nav>
      </header>
      <article className="info-card">
        <nav className="breadcrumb" aria-label="面包屑导航"><a href={`/${locale}/`}>{t("home_breadcrumb")}</a><span>/</span><span>{en && titleEn ? titleEn : title}</span></nav>
        <span className="info-eyebrow">{en && eyebrowEn ? eyebrowEn : eyebrow}</span>
        <h1>{en && titleEn ? titleEn : title}</h1>
        <p className="info-intro">{en && introEn ? introEn : intro}</p>
        <div className="info-body">{children}</div>
      </article>
      <footer><span>Pixkit · AIXUNO 旗下图片工具</span><nav aria-label="Aixuno 站群"><a href="https://md.aixuno.com/">Markdown 转换</a><a href="https://compress.aixuno.com/">文件压缩</a><a href="https://pdf.aixuno.com/">PDF 工具</a><a href="https://bg.aixuno.com/">AI 抠图</a><a href="https://scan.aixuno.com/">文档扫描</a><a href="https://aixuno.com/">证件照制作</a><a href="https://restore.aixuno.com/">老照片修复</a><a href="https://watermark.aixuno.com/">视频去水印</a><a href="https://devtools.aixuno.com/">效率工具箱</a></nav><nav><a href={`/${locale}/about`}>关于</a><a href={`/${locale}/contact`}>联系</a><a href={`/${locale}/privacy`}>隐私</a><a href={`/${locale}/terms`}>条款</a><a href={`/${locale}/disclaimer`}>免责声明</a><a href={`/${locale}/changelog`}>更新记录</a></nav></footer>
    </main>
  );
}
