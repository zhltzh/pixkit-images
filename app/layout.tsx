import type { Metadata, Viewport } from "next";
import { SITE_URL } from "./site-config";
import { SiteNetwork, SiteUtilityLinks } from "./site-network";
import { LocaleProvider } from "./i18n";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#101820",
};

export async function generateMetadata(): Promise<Metadata> {
  // Static export has no request headers, so the canonical base comes from the
  // configured site URL instead of x-forwarded-host.
  const base = new URL(SITE_URL);
  const title = "Pixkit 批量图片压缩转换 - 免费在线，本地处理不上传";
  const description = "免费的浏览器本地批量图片工具，支持 JPG、PNG、WebP、AVIF 转换，并可导入 BMP、ICO、SVG 进行压缩、裁剪、尺寸调整和水印处理。";
  return {
    metadataBase: base,
    applicationName: "Pixkit",
    title,
    description,
    manifest: "/manifest.webmanifest",
    authors: [{ name: "Pixkit" }],
    creator: "Pixkit",
    publisher: "AIXUNO",
    category: "technology",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: { canonical: base },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Pixkit",
      locale: "zh_CN",
      url: base,
      images: [{ url: new URL("/og.png", base), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [new URL("/og.png", base)] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 性能：提前建立百度统计连接，缩短首屏第三方请求延迟 */}
        <link rel="preconnect" href="https://hm.baidu.com" />
        <link rel="dns-prefetch" href="https://hm.baidu.com" />
      </head>
      <body>
        <LocaleProvider>
          <SiteNetwork brand={{ href: "/", mark: "P", label: "Pixkit" }} />
          {children}
          <SiteUtilityLinks />
        </LocaleProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://md.aixuno.com/#organization",
              name: "AIXUNO",
              url: "https://md.aixuno.com",
              subOrganization: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Pixkit",
              url: SITE_URL,
              parentOrganization: { "@id": "https://md.aixuno.com/#organization" },
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "Pixkit",
              url: SITE_URL,
              inLanguage: "zh-CN",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "SoftwareApplication",
              "@id": `${SITE_URL}/#app`,
              name: "Pixkit",
              url: SITE_URL,
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Any",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              featureList: [
                "图片格式转换（JPG、PNG、WebP）",
                "批量图片压缩",
                "批量图片缩放",
                "批量裁剪与旋转",
                "批量加水印与重命名",
              ],
              isAccessibleForFree: true,
              screenshot: {
                "@type": "ImageObject",
                url: `${SITE_URL}/screenshot.png`,
                width: 1280,
                height: 800,
              },
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }) }} />
        {/* 百度统计 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var _hmt=_hmt||[];(function(){var hm=document.createElement("script");hm.src="https://hm.baidu.com/hm.js?ef887868142b18a0c32bd9e20da7d91f";var s=document.getElementsByTagName("script")[0];s.parentNode.insertBefore(hm,s);})();`,
          }}
        />
      </body>
    </html>
  );
}
