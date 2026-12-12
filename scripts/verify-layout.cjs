// 验证三项改动：LOGO 合并、spotlight 轮播、第三个工具浅色 active
const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:4182/zh/tools/batch-image-compressor/", { waitUntil: "load", timeout: 30000 });
  await page.waitForSelector(".first-screen", { timeout: 15000 });
  await page.waitForTimeout(800);

  const merged = await page.evaluate(() => {
    const network = document.querySelector('nav[aria-label*="Aixuno"]');
    const brand = network?.querySelector(".brand-mark");
    const oldHeader = document.querySelector(".site-header");
    return {
      brandInNetwork: !!brand,
      brandLabel: network?.querySelector("a[aria-label]")?.textContent || "",
      oldHeaderGone: !oldHeader,
      networkH: Math.round(network.getBoundingClientRect().height),
    };
  });

  await page.waitForTimeout(1900);
  const spotlight = await page.evaluate(() => {
    const card = document.querySelector(".tool-rail .tool-card.spotlight");
    return card
      ? { title: card.querySelector("strong").textContent, desc: (card.querySelector("small")?.textContent || "").slice(0, 14), shadow: getComputedStyle(card).boxShadow !== "none" }
      : { title: null };
  });

  await page.evaluate(() => {
    const cards = [...document.querySelectorAll(".tool-rail .tool-card")];
    cards[2]?.click();
  });
  await page.waitForTimeout(400);
  const thirdActive = await page.evaluate(() => {
    const card = document.querySelector(".tool-rail .tool-card:nth-child(3)");
    const cs = getComputedStyle(card);
    const strong = card.querySelector("strong");
    return { bg: cs.backgroundColor, titleColor: getComputedStyle(strong).color, strongSize: getComputedStyle(strong).fontSize, desc: (card.querySelector("small")?.textContent || "").slice(0, 16) };
  });

  await page.screenshot({ path: "D:/真的游戏/demo-E-merged-spotlight.png" });
  await browser.close();
  console.log(JSON.stringify({ merged, spotlight, thirdActive }, null, 2));
})();
