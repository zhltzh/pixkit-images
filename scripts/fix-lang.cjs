/**
 * Post-build fix: static export renders every page through the root layout,
 * whose <html lang> cannot vary by locale at build time. This script rewrites
 * the lang attribute (and matching og:locale) for the en/ko subtrees.
 * zh is the build-time default. Run via "npm run postbuild:static".
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "out");

function walk(dir, cb) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, cb);
    else if (entry.isFile()) cb(full);
  }
}

// locale 子树 → [html lang, og:locale]
const SUBTREES = {
  en: ['<html lang="en">', "en_US"],
  ko: ['<html lang="ko">', "ko_KR"],
};

let total = 0;
for (const [dir, [langTag, ogLocale]] of Object.entries(SUBTREES)) {
  let count = 0;
  walk(path.join(OUT, dir), (file) => {
    if (!file.endsWith(".html")) return;
    let html = fs.readFileSync(file, "utf8");
    const before = html;
    html = html.replace(/<html lang="zh-CN">/, langTag);
    html = html.replace(
      /property="og:locale" content="zh_CN"/,
      `property="og:locale" content="${ogLocale}"`
    );
    if (html !== before) {
      fs.writeFileSync(file, html);
      count++;
    }
  });
  console.log(`fix-lang: ${count} ${dir} pages updated`);
  total += count;
}
console.log(`fix-lang: done (${total} pages)`);
