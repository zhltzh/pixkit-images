import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { normalizeLocale } from "@/app/i18n-content";
import { InfoPage } from "@/app/info-page";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/app/site-config";

type PageProps = { params: Promise<{ locale: string }> };

// 页面元数据三语表（zh 为正文案）
const META: Record<string, { title: string; description: string }> = {
  zh: { title: "Pixkit 免责声明｜图片处理结果与使用建议", description: "Pixkit 免责声明：说明处理结果质量、批量操作建议、第三方链接与商标归属等事项；使用工具处理重要图片前请自行做好备份，避免出现不可挽回的损失。" },
  en: {"title":"Pixkit Disclaimer | Results & usage notes","description":"Pixkit disclaimer: output quality, batch-operation advice, third-party links and trademark ownership."},
  ko: {"title":"Pixkit 면책조항｜처리 결과와 사용 권고","description":"Pixkit 면책조항: 처리 결과 품질, 일괄 작업 권고, 제3자 링크와 상표 권리 안내. 중요한 이미지를 처리하기 전에 미리 백업하세요."},
  ja: {"title":"Pixkit 免責事項｜処理結果と利用上の注意","description":"Pixkit 免責事項：出力品質、バッチ処理の注意、サードパーティリンクと商標権について。大切な画像は処理前に必ずバックアップしてください。"},
  fr: {"title":"Avertissement Pixkit | résultats et notes d’usage","description":"Avertissement Pixkit : qualité des résultats, conseils pour les traitements par lot, liens tiers et droits de marque."},
  de: {"title":"Pixkit Haftungsausschluss | Ergebnisse & Nutzungshinweise","description":"Pixkit-Hinweis: Ausgabequalität, Empfehlungen zur Stapelverarbeitung, Drittanbieter-Links und Markenrechte."},
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = META[locale];
  const canonical = absoluteUrl(`/${locale}/disclaimer/`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl("/zh/disclaimer/"),
        en: absoluteUrl("/en/disclaimer/"),
        ko: absoluteUrl("/ko/disclaimer/"),
        ja: absoluteUrl("/ja/disclaimer/"),
        fr: absoluteUrl("/fr/disclaimer/"),
        de: absoluteUrl("/de/disclaimer/"),
        "x-default": absoluteUrl("/zh/disclaimer/"),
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

export default async function DisclaimerPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);

  return (
    <InfoPage
      ssrLang={locale}
      eyebrow="DISCLAIMER"
      title="免责声明"
      intro="使用 Pixkit 前请了解以下事项。最后更新：2026 年 11 月 20 日。"
      eyebrowEn="DISCLAIMER"
      titleEn="Disclaimer"
      introEn="Please read the following before using Pixkit. Last updated: November 20, 2026."
    >
      {locale === "zh" ? (
        <>
          <section><h2>处理结果</h2><p>格式转换、压缩、裁剪与水印均为尽力而为的算法处理。结果质量取决于原图与浏览器能力，请在分发或商用前自行检查输出效果。</p></section>
          <section><h2>批量操作</h2><p>批量处理大量图片时，建议先用少量样本确认参数效果，再处理全部图片，避免参数不当造成批量返工。</p></section>
          <section><h2>浏览器兼容性</h2><p>AVIF 等新格式的导出能力取决于浏览器实现。不同浏览器的结果可能存在差异，请以你实际使用的浏览器输出为准。</p></section>
          <section><h2>商标与归属</h2><p>JPG、PNG、WebP、AVIF 等均为各自所有者的商标或产物，与 AIXUNO 无从属关系。页面提及的第三方项目仅用于说明兼容性。</p></section>
          <section><h2>外部链接</h2><p>页面链接到 AIXUNO 站群或其他资源仅为方便起见，我们对外部站点的内容与做法不承担责任。</p></section>
        </>
      ) : (
        <>
          <section><h2>Processing results</h2><p>Format conversion, compression, cropping and watermarking are best-effort algorithmic processes. Output quality depends on the source image and your browser's capabilities — check the results yourself before distributing or commercial use.</p></section>
          <section><h2>Batch operations</h2><p>When processing large batches, confirm parameters on a small sample first, then run the full set — a wrong setting otherwise multiplies across every image.</p></section>
          <section><h2>Browser compatibility</h2><p>Export support for newer formats such as AVIF depends on the browser's implementation. Results may differ between browsers; trust the output of the browser you actually use.</p></section>
          <section><h2>Trademarks and attribution</h2><p>JPG, PNG, WebP, AVIF and the like are trademarks or products of their respective owners, with no affiliation to AIXUNO. Third-party projects mentioned on pages are cited only to describe compatibility.</p></section>
          <section><h2>External links</h2><p>Links to the AIXUNO network or other resources are provided for convenience; we take no responsibility for the content or practices of external sites.</p></section>
        </>
      )}
    </InfoPage>
  );
}
