/**
 * 教程（guides）元数据。
 * 正文在 app/guides/<slug>/page.tsx，这里只存列表、SEO 与互链需要的信息。
 */
export interface GuideMeta {
  slug: string;
  /** 页面 H1 与 metadata title（不含站点后缀）——zh */
  title: string;
  /** meta description，150 字以内——zh */
  description: string;
  /** 列表页卡片摘要——zh */
  summary: string;
  /** 对应站内工具 slug */
  toolSlug: string;
  toolName: string;
  /** 建议 3 个，必须存在于本列表，避免死链 */
  related: string[];
  datePublished: string;
  dateModified: string;
  /** 英文版元数据：非 zh 路由使用（ko/ja/fr/de 亦回退到此层） */
  en: {
    title: string;
    description: string;
    summary: string;
    toolName: string;
  };
}

export const GUIDE_LIST_PATH = "/guides";

const PUBLISHED = "2026-11-23";
const MODIFIED = "2026-11-23";

export const GUIDES: GuideMeta[] = [
  {
    slug: "batch-resize-images",
    title: "图片怎么批量改尺寸？一次统一 50 张的宽度",
    description:
      "几十张图片宽度参差不齐？本文讲清目标宽度怎么定、等比例缩放怎么避免变形，以及在浏览器里一次批量调整图片尺寸并打包下载的完整步骤，全程本地处理不上传。",
    summary: "目标宽度怎么定、等比例怎么保持，50 张图片一次处理完。",
    toolSlug: "batch-image-resizer",
    toolName: "批量调整尺寸",
    related: ["compress-image-to-200kb", "crop-images-to-square", "jpg-png-webp-conversion"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to batch-resize images: unify 50 widths in one pass",
      description:
        "Dozens of images with mismatched widths? This guide covers choosing a target width, keeping the aspect ratio undistorted, and batch-resizing everything in your browser with a ZIP download — all locally, nothing uploaded.",
      summary: "Pick the target width, keep proportions intact — 50 images done in one run.",
      toolName: "Batch Resize",
    },
  },
  {
    slug: "compress-image-to-200kb",
    title: "图片怎么压缩到 200KB 以内？按这个顺序试",
    description:
      "上传平台要求图片小于 200KB？本文说明质量和格式怎么调、为什么 PNG 压不动，以及压缩不达标时先改尺寸再换格式的处理顺序，附免费在线工具实测。",
    summary: "从质量参数到改尺寸，压到 200KB 以内的处理顺序。",
    toolSlug: "batch-image-compressor",
    toolName: "批量压缩",
    related: ["batch-resize-images", "jpg-png-webp-conversion", "add-watermark-to-images"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to compress images under 200KB — try this order",
      description:
        "Upload portals demanding images under 200KB? Here's how to tune quality and format, why PNG barely compresses, and the resize-then-reformat fallback order when the first pass isn't enough.",
      summary: "From quality settings to resizing — the order that gets files under 200KB.",
      toolName: "Batch Compress",
    },
  },
  {
    slug: "jpg-png-webp-conversion",
    title: "JPG、PNG、WebP 怎么互转？批量格式转换指南",
    description:
      "照片、透明素材、网页配图该用哪种格式？本文对比 JPG、PNG、WebP 的透明支持、体积和兼容性，并给出批量互转的具体操作步骤，本地处理免上传。",
    summary: "透明、体积、兼容性三方面对比，选对格式再批量转换。",
    toolSlug: "image-format-converter",
    toolName: "格式转换",
    related: ["compress-image-to-200kb", "batch-resize-images", "crop-images-to-square"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "JPG, PNG or WebP? A batch format-conversion guide",
      description:
        "Photos, transparent assets or web graphics — which format fits? A comparison of JPG, PNG and WebP across transparency, file size and compatibility, plus step-by-step batch conversion, locally in your browser.",
      summary: "Compare transparency, size and compatibility — pick the format, then batch-convert.",
      toolName: "Format Converter",
    },
  },
  {
    slug: "crop-images-to-square",
    title: "图片怎么裁剪成 1:1 正方形？批量统一比例",
    description:
      "电商主图、头像、封面需要统一比例？本文讲 1:1、4:3、16:9 怎么选，九个保留位置怎么用，避免批量裁剪时切掉图片主体，浏览器本地完成。",
    summary: "九宫格定位保住主体，1:1、16:9 比例批量统一。",
    toolSlug: "batch-image-crop-rotate",
    toolName: "裁剪旋转",
    related: ["batch-resize-images", "add-watermark-to-images", "compress-image-to-200kb"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to crop images to 1:1 squares in batch",
      description:
        "Product shots, avatars and covers all need consistent ratios? How to choose between 1:1, 4:3 and 16:9, use the nine anchor positions, and avoid cutting off the subject when cropping in bulk — locally in your browser.",
      summary: "Nine-point anchoring keeps the subject safe; unify 1:1 and 16:9 in one run.",
      toolName: "Crop & Rotate",
    },
  },
  {
    slug: "add-watermark-to-images",
    title: "图片怎么批量加水印？文字与品牌图两种做法",
    description:
      "给图片加文字水印或品牌图片水印，防止素材被随意转发。本文说明水印位置、大小、透明度怎么设置，以及一次应用到全部图片的完整步骤，免费且不上传。",
    summary: "右下角文字、右上角图片水印，一次套用到全部图片。",
    toolSlug: "batch-image-watermark-rename",
    toolName: "水印命名",
    related: ["batch-rename-images", "batch-resize-images", "compress-image-to-200kb"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to batch-watermark images: text and brand logo",
      description:
        "Add text or logo watermarks to stop images from being forwarded freely. Position, size and opacity explained, plus the exact steps to apply one watermark across an entire batch — free, nothing uploaded.",
      summary: "Bottom-right text or top-right logo — one setting applied to every image.",
      toolName: "Watermark & Rename",
    },
  },
  {
    slug: "batch-rename-images",
    title: "图片怎么批量重命名？统一前缀加顺序编号",
    description:
      "商品图、相册、交付文件的文件名混乱？用统一前缀加顺序编号批量重命名，本文讲清排序依据、非法字符处理以及如何避免覆盖原图，本地处理即做即得即用。",
    summary: "统一前缀加 01、02 编号，导入顺序就是命名顺序。",
    toolSlug: "batch-image-watermark-rename",
    toolName: "水印命名",
    related: ["add-watermark-to-images", "batch-resize-images", "crop-images-to-square"],
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    en: {
      title: "How to batch-rename images with a prefix and sequence numbers",
      description:
        "Messy filenames across product photos, albums and deliverables? Rename everything with one prefix plus ordered numbers — sort criteria, illegal-character handling and how originals stay untouched.",
      summary: "One prefix plus 01, 02… — the import order becomes the naming order.",
      toolName: "Watermark & Rename",
    },
  },
];

export function getGuideBySlug(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}

/** locale-aware 文案访问：zh 用正主字段，其余（en/ja/fr/de/ko）用 en 层 */
export function guideCopy(guide: GuideMeta, locale: string) {
  const isZh = locale === "zh";
  return {
    title: isZh ? guide.title : guide.en.title,
    description: isZh ? guide.description : guide.en.description,
    summary: isZh ? guide.summary : guide.en.summary,
    toolName: isZh ? guide.toolName : guide.en.toolName,
  };
}

export function guideUrl(locale: string, slug: string) {
  return `/${locale}/guides/${slug}/`;
}
