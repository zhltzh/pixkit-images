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

// Site-network bar + misc UI: SSG renders the client DICT with its default
// zh locale, so the site bar and a few aria labels come out Chinese on every
// language page. fix-lang rewrites them per subtree (the SiteNetwork labels
// and dropzone aria are a small fixed set — full DICT locales land later).
const NETWORK_MAP = {
  en: {
    "Aixuno 产品线": "Aixuno products",
    "图片上传区域，按回车选择图片或将文件拖入": "Image drop zone: press Enter to choose images or drop files here",
    "分享这篇内容": "Share this content",
    "复制链接": "Copy link",
    "已复制": "Copied",
    "分享到 X": "Share on X",
    "分享到微博": "Share on Weibo",
    "微博": "Weibo",
    "Markdown 转换": "Markdown",
    "Pixkit 图片批量处理": "Pixkit Image Tools",
    "文件压缩": "File Compress",
    "PDF 工具": "PDF Tools",
    "AI 抠图": "AI Cutout",
    "文档扫描": "Document Scan",
    "证件照制作": "ID Photo",
    "老照片修复": "Photo Restore",
    "视频去水印": "Watermark Remover",
    "效率工具箱": "Devtools",
    "邮件反馈": "Email feedback",
    "隐私说明": "Privacy",
  },
  ja: {
    "Aixuno 产品线": "Aixuno ツール群",
    "图片上传区域，按回车选择图片或将文件拖入": "画像アップロード領域：Enter キーで画像を選択、またはファイルをドロップ",
    "分享这篇内容": "この記事を共有",
    "复制链接": "リンクをコピー",
    "已复制": "コピーしました",
    "分享到 X": "X で共有",
    "分享到微博": "Weibo で共有",
    "微博": "Weibo",
    "Markdown 转换": "Markdown 変換",
    "Pixkit 图片批量处理": "Pixkit 画像ツール",
    "文件压缩": "ファイル圧縮",
    "PDF 工具": "PDF ツール",
    "AI 抠图": "AI 背景除去",
    "文档扫描": "ドキュメントスキャン",
    "证件照制作": "証明写真",
    "老照片修复": "写真復元",
    "视频去水印": "ウォーターマーク削除",
    "效率工具箱": "効率ツールボックス",
    "邮件反馈": "メールフィードバック",
    "隐私说明": "プライバシー",
  },
  ko: {
    "Aixuno 产品线": "Aixuno 도구 모음",
    "图片上传区域，按回车选择图片或将文件拖入": "이미지 업로드 영역: Enter 키로 이미지 선택 또는 파일 끌어다 놓기",
    "分享这篇内容": "이 콘텐츠 공유",
    "复制链接": "링크 복사",
    "已复制": "복사되었습니다",
    "分享到 X": "X로 공유",
    "分享到微博": "Weibo로 공유",
    "微博": "Weibo",
    "Markdown 转换": "마크다운 변환",
    "Pixkit 图片批量处理": "Pixkit 이미지 도구",
    "文件压缩": "파일 압축",
    "PDF 工具": "PDF 도구",
    "AI 抠图": "AI 배경 제거",
    "文档扫描": "문서 스캔",
    "证件照制作": "증명사진",
    "老照片修复": "옛날사진 복원",
    "视频去水印": "영상 워터마크 제거",
    "效率工具箱": "효율 도구상자",
    "邮件反馈": "이메일 피드백",
    "隐私说明": "개인정보",
  },
  fr: {
    "Aixuno 产品线": "Produits Aixuno",
    "图片上传区域，按回车选择图片或将文件拖入": "Zone d’import d’images : Entrée pour choisir des images ou déposez des fichiers ici",
    "分享这篇内容": "Partager ce contenu",
    "复制链接": "Copier le lien",
    "已复制": "Copié",
    "分享到 X": "Partager sur X",
    "分享到微博": "Partager sur Weibo",
    "微博": "Weibo",
    "Markdown 转换": "Convertisseur Markdown",
    "Pixkit 图片批量处理": "Outils image Pixkit",
    "文件压缩": "Compression de fichiers",
    "PDF 工具": "Outils PDF",
    "AI 抠图": "Détourage IA",
    "文档扫描": "Scan de documents",
    "证件照制作": "Photo d’identité",
    "老照片修复": "Restauration photo",
    "视频去水印": "Suppression de filigrane",
    "效率工具箱": "Utilitaires dev",
    "邮件反馈": "Retours par e-mail",
    "隐私说明": "Confidentialité",
  },
  de: {
    "Aixuno 产品线": "Aixuno-Produkte",
    "图片上传区域，按回车选择图片或将文件拖入": "Bild-Upload-Bereich: Enter zum Auswählen oder Dateien hier hineinziehen",
    "分享这篇内容": "Diesen Inhalt teilen",
    "复制链接": "Link kopieren",
    "已复制": "Kopiert",
    "分享到 X": "Auf X teilen",
    "分享到微博": "Auf Weibo teilen",
    "微博": "Weibo",
    "Markdown 转换": "Markdown-Konverter",
    "Pixkit 图片批量处理": "Pixkit Bild-Tools",
    "文件压缩": "Dateikomprimierung",
    "PDF 工具": "PDF-Tools",
    "AI 抠图": "KI-Freisteller",
    "文档扫描": "Dokument-Scan",
    "证件照制作": "ID-Foto",
    "老照片修复": "Fotorestaurierung",
    "视频去水印": "Wasserzeichen-Entfernung",
    "效率工具箱": "Dev-Werkzeuge",
    "邮件反馈": "E-Mail-Feedback",
    "隐私说明": "Datenschutz",
  },
};

let retagged = 0;
for (const [lang, map] of Object.entries(NETWORK_MAP)) {
  const subtree = path.join(OUT, lang);
  if (!fs.existsSync(subtree)) continue;
  let count = 0;
  walk(subtree, (file) => {
    if (!file.endsWith(".html")) return;
    let html = fs.readFileSync(file, "utf8");
    let changed = false;
    for (const [zh, target] of Object.entries(map)) {
      if (html.includes(zh)) {
        html = html.split(zh).join(target);
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(file, html);
      count++;
    }
  });
  retagged += count;
  console.log(`fix-lang: ${count} ${lang} pages re-labeled (site bar/UI)`);
}
console.log(`fix-lang: site-bar/UI relabel done (${retagged} pages)`);
