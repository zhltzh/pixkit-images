import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { normalizeLocale } from "@/app/i18n-content";
import { InfoPage } from "@/app/info-page";
import { ContactEmail } from "@/app/contact-email";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/app/site-config";

type PageProps = { params: Promise<{ locale: string }> };

// 页面元数据三语表（zh 为正文案）
const META: Record<string, { title: string; description: string }> = {
  zh: { title: "联系我们｜Pixkit 图片工具反馈", description: "向 Pixkit 团队反馈使用问题、建议新功能或提出合作意向，支持通过页面渠道或 GitHub 仓库提交，我们通常会在几天内回复，欢迎交流。" },
  en: {"title":"Contact | Pixkit image tool feedback","description":"Send issues, feature ideas or partnership proposals to the Pixkit team — we usually reply within a few days."},
  ko: {"title":"문의하기｜Pixkit 이미지 도구 피드백","description":"문제, 기능 제안, 협업 제안을 Pixkit 팀에 보내 주세요. 보통 며칠 이내에 답변드리며, 새로운 이미지 도구 아이디어도 환영합니다."},
  ja: {"title":"お問い合わせ｜Pixkit 画像ツールへのフィードバック","description":"問題点・機能のご提案・連携のご相談を Pixkit チームへお寄せください。通常数日以内にご返信します。新しい画像ツールのアイデアも歓迎します。"},
  fr: {"title":"Contact | retours sur les outils image Pixkit","description":"Envoyez problèmes, idées de fonctions ou propositions de partenariat à l’équipe Pixkit — réponse généralement sous quelques jours."},
  de: {"title":"Kontakt | Feedback zu den Pixkit Bildwerkzeugen","description":"Melden Sie Probleme, Feature-Ideen oder Kooperationen an das Pixkit-Team — Antwort meist innerhalb weniger Tage."},
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const meta = META[locale];
  const canonical = absoluteUrl(`/${locale}/contact/`);
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical,
      languages: {
        "zh-CN": absoluteUrl("/zh/contact/"),
        en: absoluteUrl("/en/contact/"),
        ko: absoluteUrl("/ko/contact/"),
        ja: absoluteUrl("/ja/contact/"),
        fr: absoluteUrl("/fr/contact/"),
        de: absoluteUrl("/de/contact/"),
        "x-default": absoluteUrl("/zh/contact/"),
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

export default async function ContactPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  setRequestLocale(locale);

  return (
    <InfoPage
      ssrLang={locale}
      eyebrow="CONTACT"
      title="联系我们"
      intro="每一条消息我们都会阅读，通常几天内回复。"
      eyebrowEn="CONTACT"
      titleEn="Contact Us"
      introEn="We read every message and usually reply within a few days."
    >
      {locale === "zh" ? (
        <>
          <section><h2>邮件反馈</h2><p><ContactEmail label="bushiyayaya@qq.com" className="contact-mail" /></p></section>
          <section><h2>问题反馈</h2><p>发现缺陷或有功能建议？请说明使用的浏览器与设备，并尽可能附上示例图片（请勿发送涉及隐私的照片）。</p></section>
          <section><h2>其他站点的反馈</h2><p>AIXUNO 站群其他工具的问题，请通过对应站点页脚的联系方式反馈，这样能更快找到负责的维护者。</p></section>
        </>
      ) : (
        <>
          <section><h2>Email</h2><p><ContactEmail label="bushiyayaya@qq.com" className="contact-mail" /></p></section>
          <section><h2>Bug reports and ideas</h2><p>Found a defect or have a feature idea? Tell us your browser and device, and attach a sample image if possible (please don't send privacy-sensitive photos).</p></section>
          <section><h2>Feedback for other sites</h2><p>For issues with other tools in the AIXUNO network, use the contact channel in that site's footer — it reaches the maintainer directly.</p></section>
        </>
      )}
    </InfoPage>
  );
}
