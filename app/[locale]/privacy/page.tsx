import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { normalizeLocale } from "@/app/i18n-content";
import { InfoPage } from "@/app/info-page";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/app/site-config";

type PageProps = { params: Promise<{ locale: string }> };

// 页面元数据三语表（zh 为正文案）
const META: Record<string, { title: string; description: string }> = {
  zh: { title: "Pixkit 隐私说明｜图片在浏览器本地处理", description: "了解 Pixkit 如何在浏览器本地处理图片、哪些数据不会上传，以及用户使用工具时需要注意的事项；关闭页面即销毁数据，无账号、不收集文件内容。" },
  en: {"title":"Pixkit Privacy | Images processed in your browser","description":"How Pixkit processes images locally in your browser, what data never uploads, and what to keep in mind."},
  ko: {"title":"Pixkit 개인정보 안내｜이미지 브라우저 로컬 처리","description":"Pixkit이 브라우저에서 이미지를 로컬 처리하는 방식과 업로드되지 않는 데이터, 이용 시 주의사항을 안내합니다. 페이지를 닫으면 데이터는 즉시 삭제됩니다."},
  ja: {"title":"Pixkit プライバシー｜画像はブラウザ内でローカル処理","description":"Pixkit がブラウザ内で画像をローカル処理する仕組み、送信されないデータ、利用時の注意点をご案内します。ページを閉じればデータは直ちに破棄されます。"},
  fr: {"title":"Pixkit Confidentialité | images traitées dans votre navigateur","description":"Comment Pixkit traite les images localement dans votre navigateur, quelles données ne partent jamais, et ce qu’il faut garder à l’esprit."},
  de: {"title":"Pixkit Datenschutz | Bilder im Browser lokal verarbeitet","description":"Wie Pixkit Bilder lokal im Browser verarbeitet, welche Daten nie hochgeladen werden und was Sie beachten sollten."},
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = META[locale];
  const canonical = absoluteUrl(`/${locale}/privacy/`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl("/zh/privacy/"),
        en: absoluteUrl("/en/privacy/"),
        ko: absoluteUrl("/ko/privacy/"),
        ja: absoluteUrl("/ja/privacy/"),
        fr: absoluteUrl("/fr/privacy/"),
        de: absoluteUrl("/de/privacy/"),
        "x-default": absoluteUrl("/zh/privacy/"),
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

export default async function PrivacyPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);

  return (
    <InfoPage
      ssrLang={locale}
      eyebrow="PRIVACY"
      title="Pixkit 隐私说明"
      intro="Pixkit 的核心图片处理在当前浏览器中完成，图片无需提交到 Pixkit 服务器。最后更新：2026 年 8 月 9 日。"
      eyebrowEn="PRIVACY"
      titleEn="Pixkit Privacy"
      introEn="Pixkit's core image processing happens entirely in your current browser — images are never submitted to a Pixkit server. Last updated: August 9, 2026."
    >
      {locale === "zh" ? (
        <>
          <section><h2>图片与文件</h2><p>用户选择、拖入、粘贴的图片以及用于水印的图片保存在当前页面会话中，并通过浏览器能力进行处理。Pixkit 不要求创建账户，也不会主动把这些图片上传到服务器。</p></section>
          <section><h2>处理结果</h2><p>转换、压缩、裁剪、旋转、水印和 ZIP 文件均由当前设备生成。关闭或刷新页面后，尚未下载的临时结果可能丢失。</p></section>
          <section><h2>访问与统计</h2><p>托管服务可能记录维持网站安全和稳定所需的常规访问日志。未来如接入访问统计或错误监测，我们会在此说明使用目的和范围，不会把用户图片作为统计内容。</p></section>
          <section><h2>第三方链接</h2><p>页面可能链接到 AIXUNO 或其他相关资源。离开 Pixkit 后，目标网站适用其自身的隐私政策。</p></section>
        </>
      ) : (
        <>
          <section><h2>Images and files</h2><p>Images you choose, drop or paste — plus any images used for watermarks — live only in the current page session and are processed with browser capabilities. Pixkit requires no account and never uploads these images to a server.</p></section>
          <section><h2>Processing results</h2><p>Conversions, compressions, crops, rotations, watermarks and ZIP files are all produced on your current device. Closing or refreshing the page discards temporary results you haven't downloaded.</p></section>
          <section><h2>Access and analytics</h2><p>The hosting service may keep routine access logs needed for security and stability. If analytics or error monitoring are ever added, we will state their purpose and scope here — user images will never be part of any statistics.</p></section>
          <section><h2>Third-party links</h2><p>Pages may link to AIXUNO or related resources. Once you leave Pixkit, the target site's own privacy policy applies.</p></section>
        </>
      )}
    </InfoPage>
  );
}
