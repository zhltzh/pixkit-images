import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { LocaleProvider } from "@/app/i18n";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

// 语言子树的 html lang / og:locale 由 scripts/fix-lang.cjs 在构建后重写
// （root layout 无法按 locale 变化，SSG 限制）。
export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }
  setRequestLocale(locale);

  // Explicit messages so client components work under static export
  // (otherwise the provider resolves them via request headers).
  const messages = await getMessages();

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://aixuno.com/#organization",
    name: "Aixuno",
    url: "https://aixuno.com/",
    sameAs: ["https://github.com/zhltzh"],
    subOrganization: { "@type": "Organization", name: "Pixkit", url: "https://image.aixuno.com/" },
  };

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      {/* SSG 首屏语言：按路由子树初始化 UI 字典（zh 中文 / 其余英文层），
          替代默认 zh——此前 ko/ja/fr/de 页面首屏及水合后都显示中文。 */}
      <LocaleProvider initialLocale={locale === "zh" ? "zh" : "en"}>
        {children}
      </LocaleProvider>
    </NextIntlClientProvider>
  );
}
