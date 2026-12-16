/**
 * Post-build fix: static export renders every page through the root layout,
 * whose <html lang> cannot vary by locale at build time. This script rewrites
 * the lang attribute (and matching og:locale) for the en/ko subtrees.
 * zh is the build-time default. Run via "npm run postbuild:static".
 *
 * Also emits out/index.html: next-intl runs with localePrefix "always", so
 * no page exists at "/" in the static export. The generated entry page picks
 * a locale from the browser and redirects (meta refresh fallback).
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "out");
const LOCALES = ["zh", "en", "ko", "ja", "fr", "de"];
const FALLBACK_LOCALE = "en";

function writeRootIndex() {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pixkit Images — free online image tools</title>
<meta name="robots" content="noindex">
<link rel="alternate" hreflang="en" href="/en/">
<link rel="alternate" hreflang="zh-Hans" href="/zh/">
<link rel="alternate" hreflang="ko" href="/ko/">
<link rel="alternate" hreflang="ja" href="/ja/">
<link rel="alternate" hreflang="fr" href="/fr/">
<link rel="alternate" hreflang="de" href="/de/">
<link rel="alternate" hreflang="x-default" href="/en/">
<meta http-equiv="refresh" content="0;url=/${FALLBACK_LOCALE}/">
<script>
(function () {
  var lang = (navigator.language || navigator.userLanguage || "").toLowerCase();
  var locale = "${FALLBACK_LOCALE}";
  if (lang.indexOf("zh") === 0) locale = "zh";
  else if (lang.indexOf("ko") === 0) locale = "ko";
  else if (lang.indexOf("ja") === 0) locale = "ja";
  else if (lang.indexOf("fr") === 0) locale = "fr";
  else if (lang.indexOf("de") === 0) locale = "de";
  location.replace("/" + locale + "/");
})();
</script>
</head>
<body>
<noscript>
<p>Pixkit Images — free online image tools:</p>
<ul>
<li><a href="/en/">English</a></li>
<li><a href="/zh/">简体中文</a></li>
<li><a href="/ko/">한국어</a></li>
<li><a href="/ja/">日本語</a></li>
<li><a href="/fr/">Français</a></li>
<li><a href="/de/">Deutsch</a></li>
</ul>
</noscript>
</body>
</html>
`;
  fs.writeFileSync(path.join(OUT, "index.html"), html);
  console.log(`fix-lang: root index.html written (fallback /${FALLBACK_LOCALE}/)`);
}

writeRootIndex();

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
  ja: ['<html lang="ja">', "ja_JP"],
  fr: ['<html lang="fr">', "fr_FR"],
  de: ['<html lang="de">', "de_DE"],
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

// ja/fr/de pages are still English clones (no translated copy yet) — mark
// them noindex so search engines never index English descriptions under
// non-English URLs. ko has real Korean tool pages, but ko/guides renders the
// English body layer, so that subtree is marked too.
const NOINDEX_DIRS = ["ja", "fr", "de", "ko/guides"];
const markNoindex = (html) => {
  if (/<meta\s+name="robots"\s+content="noindex/.test(html)) return html;
  const noindexTag = '<meta name="robots" content="noindex, follow"/>';
  if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/.test(html)) {
    return html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/, noindexTag);
  }
  return html.replace(/<head>/, `<head>${noindexTag}`);
};
let noindexed = 0;
for (const dir of NOINDEX_DIRS) {
  const subtree = path.join(OUT, dir);
  if (!fs.existsSync(subtree)) continue;
  walk(subtree, (file) => {
    if (!file.endsWith(".html")) return;
    const html = fs.readFileSync(file, "utf8");
    const out = markNoindex(html);
    if (out !== html) {
      fs.writeFileSync(file, out);
      noindexed++;
    }
  });
}
console.log(`fix-lang: ${noindexed} untranslated (en-clone) pages marked noindex`);
