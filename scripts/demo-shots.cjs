// 生成首屏改版的演示截图：node scripts/demo-shots.cjs
const { chromium } = require("playwright");
const path = require("path");

const OUT = "D:/真的游戏";

(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:4182/zh/tools/batch-image-compressor/", { waitUntil: "load", timeout: 30000 });
  await page.waitForSelector(".first-screen", { timeout: 15000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(OUT, "demo-A-first-screen.png") });

  await page.setInputFiles('input[type="file"]:not([webkitdirectory])', "D:/真的游戏/pixkit-images/public/og.png");
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(OUT, "demo-B-after-upload.png") });

  await page.evaluate(() => document.querySelector(".editor-start")?.click());
  await page.waitForSelector(".done-celebration", { timeout: 30000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, "demo-C-completed.png") });

  await browser.close();
  console.log("3 screenshots saved");
})();
