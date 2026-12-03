import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (
    !locale ||
    !routing.locales.includes(locale as (typeof routing.locales)[number])
  ) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    // 页面文案由 pageContent 数据驱动（tool-content/task-content），
    // messages 仅承载极少量壳层键。
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
