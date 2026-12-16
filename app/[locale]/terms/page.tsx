import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { normalizeLocale } from "@/app/i18n-content";
import { InfoPage } from "@/app/info-page";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/app/site-config";

type PageProps = { params: Promise<{ locale: string }> };

// 页面元数据三语表（zh 为正文案）
const META: Record<string, { title: string; description: string }> = {
  zh: { title: "Pixkit 使用条款｜免费图片工具服务条款", description: "Pixkit 使用条款：服务的提供方式、用户内容的权利归属、可接受的使用范围与责任限制说明，使用本站任何工具处理图片即视为已阅读并同意本条款。" },
  en: {"title":"Pixkit Terms | Free image tool terms of service","description":"Pixkit terms of service: how the service is provided, your content rights, acceptable use and liability limits."},
  ko: {"title":"Pixkit 서비스 이용약관｜무료 이미지 도구","description":"Pixkit 이용약관: 서비스 제공 방식, 사용자 콘텐츠 권리, 허용 이용 범위와 책임 제한. 도구를 사용하면 약관에 동의한 것으로 간주됩니다."},
  ja: {"title":"Pixkit 利用規約｜無料画像ツールのサービス規約","description":"Pixkit 利用規約：サービスの提供方式、ユーザーコンテンツの権利、許容される利用範囲と責任制限。ツールを利用すると本規約に同意したものとみなされます。"},
  fr: {"title":"Pixkit Conditions | conditions d’utilisation des outils gratuits","description":"Conditions d’utilisation de Pixkit : fourniture du service, droits sur vos contenus, usage acceptable et limites de responsabilité."},
  de: {"title":"Pixkit Nutzungsbedingungen | kostenlose Bildwerkzeuge","description":"Pixkit-Nutzungsbedingungen: Bereitstellung des Dienstes, Rechte an Ihren Inhalten, zulässige Nutzung und Haftungsbeschränkungen."},
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = META[locale];
  const canonical = absoluteUrl(`/${locale}/terms/`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl("/zh/terms/"),
        en: absoluteUrl("/en/terms/"),
        ko: absoluteUrl("/ko/terms/"),
        ja: absoluteUrl("/ja/terms/"),
        fr: absoluteUrl("/fr/terms/"),
        de: absoluteUrl("/de/terms/"),
        "x-default": absoluteUrl("/zh/terms/"),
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

export default async function TermsPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);

  return (
    <InfoPage
      ssrLang={locale}
      eyebrow="TERMS"
      title="使用条款"
      intro="使用 Pixkit 即表示同意以下条款。最后更新：2026 年 11 月 20 日。"
      eyebrowEn="TERMS"
      titleEn="Terms of Service"
      introEn="By using Pixkit you agree to the terms below. Last updated: November 20, 2026."
    >
      {locale === "zh" ? (
        <>
          <section><h2>1. 服务说明</h2><p>Pixkit 是免费的浏览器本地图片处理工具，按"现状"提供。我们可能随时调整、暂停或终止部分功能，恕不另行通知。</p></section>
          <section><h2>2. 你的内容</h2><p>你添加到页面的图片与生成的结果都在你的设备上处理，不会传输给我们。你保留对自己内容的全部权利，我们不对你处理的内容主张任何权利。</p></section>
          <section><h2>3. 可接受的使用</h2><p>你承诺不利用 Pixkit 处理无权使用的图片，不违反任何适用法律，不对网站进行自动化滥用或破坏其可用性的尝试。</p></section>
          <section><h2>4. 责任限制</h2><p>在法律允许的最大范围内，AIXUNO 对因使用或无法使用本服务造成的任何损失不承担责任。重要素材请自行保留备份。</p></section>
          <section><h2>5. 条款变更</h2><p>我们可能更新本条款。变更生效后继续使用本服务即视为接受修订后的条款。</p></section>
        </>
      ) : (
        <>
          <section><h2>1. The service</h2><p>Pixkit is a free, browser-local image toolkit provided "as is". We may adjust, suspend or discontinue features at any time without notice.</p></section>
          <section><h2>2. Your content</h2><p>Images you add and results you generate are processed on your device and never transmitted to us. You retain all rights to your own content — we claim no rights over anything you process.</p></section>
          <section><h2>3. Acceptable use</h2><p>You agree not to use Pixkit for images you have no right to process, not to violate any applicable law, and not to abuse the site through automation or attempts to disrupt its availability.</p></section>
          <section><h2>4. Limitation of liability</h2><p>To the maximum extent permitted by law, AIXUNO is not liable for any losses arising from the use of, or inability to use, this service. Keep your own backups of important material.</p></section>
          <section><h2>5. Changes to these terms</h2><p>We may update these terms. Continuing to use the service after changes take effect means you accept the revised terms.</p></section>
        </>
      )}
    </InfoPage>
  );
}
