"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "zh" | "en";

const LOCALE_KEY = "pixkit-locale";

const DICT = {
  zh: {
    net_md: "Markdown 转换",
    net_img: "Pixkit 图片批量处理",
    net_zip: "文件压缩",
    net_pdf: "PDF 工具",
    net_bg: "AI 抠图",
    net_scan: "文档扫描",
    net_idphoto: "证件照制作",
    net_restore: "老照片修复",
    net_watermark: "视频去水印",
  net_devtools: "效率工具箱",
    nav_tools: "批量处理",
    nav_features: "功能",
    nav_guides: "教程",
    nav_privacy_pill: "● 图片不离开设备",
    home_breadcrumb: "首页",
    picker_title: "选择工具",
    picker_desc: "选择一个功能，添加图片后即可开始批量处理。",
    tool_format_tag: "默认",
    tool_format_title: "格式转换",
    tool_format_desc: "JPG、PNG、WebP、AVIF 互转",
    tool_compress_tag: "常用",
    tool_compress_title: "批量压缩",
    tool_compress_desc: "更小体积，保持清晰",
    tool_resize_tag: "批量",
    tool_resize_title: "调整尺寸",
    tool_resize_desc: "等比例统一图片宽度",
    tool_crop_tag: "编辑",
    tool_crop_title: "裁剪旋转",
    tool_crop_desc: "统一比例与图片方向",
    tool_brand_tag: "更多",
    tool_brand_title: "水印命名",
    tool_brand_desc: "添加水印并整理文件名",
    feedback: "邮件反馈",
    privacy_link: "隐私说明",
    home_link: "首页",
    brand_home: "Pixkit 首页",
    nav_main: "主要导航",
    breadcrumb: "面包屑导航",
    picker_aria: "选择图片工具",
    dropzone_aria: "图片上传区域，按回车选择图片或将文件拖入",
    dropzone_strong: "将图片拖到这里",
    dropzone_small: "支持批量选择，图片不会上传到服务器",
    dropzone_pick: "选择图片",
    dropzone_folder: "选择文件夹",
    dropzone_paste: "粘贴图片（Ctrl+V）",
    download_zip: "打包下载 ZIP ↓",
    download_result: "下载结果 ↓",
    assurance_batch: "支持批量选择",
    assurance_local: "图片不上传服务器",
    assurance_formats: "主要格式 JPG · PNG · WebP · AVIF",
    assurance_import: "可导入 BMP · ICO · SVG",
    workspace_back: "返回上传图片",
    workspace_add: "继续添加",
    status_ready: "准备就绪",
    status_working_prefix: "正在处理",
    status_done_suffix: "张已完成",
    images_count: "张图片",
    total_size: "共",
    fmt_title: "选择输出格式",
    fmt_hint: "透明图片建议选择 PNG 或 WebP",
    fmt_label: "输出格式",
    fmt_keep: "保持原格式",
    fmt_png: "PNG（保留透明背景）",
    fmt_browser_no: "（当前浏览器不能导出）",
    fmt_jpg_hint: "照片兼容性最好",
    fmt_png_hint: "保留透明背景",
    fmt_webp_hint: "体积与质量平衡",
    fmt_webp_hint_no: "当前浏览器不支持",
    fmt_avif_hint: "新一代高压缩",
    fmt_avif_hint_no: "当前浏览器不支持",
    jpg_no_alpha: "JPG 不支持透明背景，透明区域将在导出时填充为白色。",
    cmp_title: "控制压缩强度",
    cmp_hint: "数值越高，细节保留越多",
    cmp_label: "压缩后格式",
    cmp_jpg: "JPG（照片兼容）",
    cmp_png: "PNG（保留透明）",
    cmp_webp: "WebP（推荐）",
    cmp_avif: "AVIF（更小体积）",
    quality_label: "图片质量",
    quality_small: "文件更小",
    quality_rec: "推荐 75–85%",
    quality_high: "画质更高",
    png_note: "PNG 使用无损编码，保持原格式时质量滑杆对体积影响有限；需要明显减小文件时建议选择 WebP。",
    rs_title: "调整尺寸",
    rs_hint: "等比例缩小，不放大图片",
    rs_limit: "限制最大宽度",
    rs_max_width: "最大宽度（像素）",
    crop_title: "裁剪图片",
    crop_hint: "先选比例，再设置尺寸和格式",
    crop_ratio_aria: "常用裁剪比例",
    crop_free: "自由",
    crop_custom: "自定义",
    crop_size_title: "输出尺寸",
    crop_px: "像素",
    crop_width: "宽度",
    crop_height: "高度",
    crop_focus_label: "裁剪区域位置",
    crop_focus_hint: "直接点击左侧画面，或使用九宫格精确选择",
    crop_focus_aria: "裁剪区域位置",
    crop_pos_tl: "左上",
    crop_pos_top: "上方",
    crop_pos_tr: "右上",
    crop_pos_left: "左侧",
    crop_pos_center: "居中",
    crop_pos_right: "右侧",
    crop_pos_bl: "左下",
    crop_pos_bottom: "下方",
    crop_pos_br: "右下",
    crop_pos_aria: "裁剪位置：",
    crop_rotate: "旋转图片",
    rotate_aria: "旋转角度",
    crop_flip: "翻转图片",
    flip_aria: "翻转图片",
    flip_h: "水平翻转",
    flip_v: "垂直翻转",
    crop_save_format: "保存格式",
    crop_apply_current: "✓ 应用到当前图片",
    crop_apply_all: "✓✓ 应用到所有图片",
    brand_title: "命名与水印",
    brand_hint: "整理输出文件",
    brand_prefix: "文件名前缀",
    brand_prefix_ph: "例如：product",
    brand_text_label: "右下角文字水印",
    brand_text_ph: "可选，例如：© 品牌名",
    brand_img_label: "右上角图片水印",
    brand_img_change: "更换水印图片",
    brand_img_pick: "选择水印图片",
    brand_img_size: "图片水印大小",
    brand_img_opacity: "图片水印透明度",
    estimate_output: "预计输出",
    estimate_preview: "即时预览",
    estimate_note: "仅供处理前参考，实际体积以导出结果为准",
    estimate_preview_note: "当前效果仅显示在缩略图中，处理后生成最终文件",
    item_ready: "待处理",
    item_working: "处理中",
    item_done: "已完成",
    item_error: "失败",
    download_one: "单张下载 ↓",
    download_current: "下载当前图片 ↓",
    crop_stage_tip: "点击画面，选择需要保留的位置",
    notice_done_fail: "已完成 {ok} 张，{fail} 张处理失败。请查看图片卡片中的原因。",
    notice_done_kept: "{ok} 张图片已完成；其中 {kept} 张压缩后未变小（多为 PNG 无损格式），已保留原文件。需要更小体积建议选择 WebP 输出。",
    notice_done_fallback: "{ok} 张图片已完成；其中 {fb} 张因原格式仅支持导入或当前浏览器不能编码，已自动输出为兼容格式。",
    notice_done_plain: "{ok} 张图片处理完成，文件已就绪，点击「下载」即可保存。",
    title_done: "✓ {ok} 张处理完成 · Pixkit",
    notice_zip_done: "已将 {n} 张处理结果打包为 ZIP，下载已经开始。",
    notice_zip_failed: "ZIP 打包没有完成，请稍后重试，或先使用单张下载。",
    notice_switch_zip: "正在打包 ZIP，请下载开始后再切换工具。",
    notice_switch_busy: "当前批量任务尚未完成，请处理结束后再切换工具。",
    notice_max: "最多同时处理 {max} 张图片，请先处理或移除部分图片后再添加。",
    notice_added_large: "已添加 {ok} 张图片，其中 {large} 张为大图，处理时可能需要更长时间和更多内存。",
    notice_added_skipped: "另有 {skipped} 个文件未加入。",
    notice_added_over: "最多 {max} 张，已忽略 {over} 张图片。",
    notice_added_dup: "已添加 {ok} 张图片；跳过 {dup} 张重复图片、{unsupported} 个不支持的文件{failed}{over}。",
    notice_added_dup_failed: "，另有 {failed} 张当前浏览器无法读取",
    notice_added_none: "没有找到可读取的新图片，请检查文件格式后重试。",
    brand_img_unsupported: "这张水印图片格式不受支持，请选择 PNG、WebP、JPG、SVG、BMP 或 ICO。",
    brand_img_added: "已添加图片水印",
    brand_img_added_suffix: "，可继续调整大小和透明度。",
    brand_subject: "Pixkit 反馈",
    crop_saved: "已保存",
    crop_saved_suffix: "的裁剪设置。",
    crop_applied_all_prefix: "当前裁剪设置已应用到全部",
    crop_applied_all_suffix: "张图片。",
    canvas_error: "浏览器无法创建画布",
    read_error: "无法读取图片",
    process_failed: "处理失败",
    features_local_num: "100%",
    features_local_title: "本地处理",
    features_local_text: "图片只存在于你的设备，不经过服务器。",
    features_tools_num: "5项",
    features_tools_title: "核心工具",
    features_tools_text: "每次专注一个处理任务，参数和结果不会互相混用。",
    features_free_num: "∞",
    features_free_title: "不限次数",
    features_free_text: "无需注册，打开网页就能使用。",
    guide_heading: "三步完成批量图片处理",
    guide_sub: "所有步骤都在当前浏览器完成，原图不会被修改。",
    format_strip_title: "主要输出格式",
    format_strip_note: "另可导入 BMP、ICO、SVG 并转换",
    faq_title: "常见问题",
    related_label: "相关工具",
    related_title: "继续处理这些图片",
    tasks_label: "常用任务",
    tasks_title: "直接完成具体图片任务",
    footer_brand: "AIXUNO 旗下图片工具",
    footer_net_aria: "Aixuno 站群",
    footer_info_aria: "站点信息",
    footer_guides: "教程",
    footer_about: "关于",
    footer_contact: "联系",
    footer_privacy: "隐私",
    footer_terms: "条款",
    footer_disclaimer: "免责声明",
    footer_changelog: "更新记录",
    footer_tagline: "隐私优先 · 浏览器本地处理",
    shot_alt: "批量处理界面：五张图片同时导入，显示各自的尺寸与体积，以及压缩后的总体积",
    shot_caption: "一次导入多张图片，每张的尺寸和体积都能看到，压缩前后对比一目了然。",
    shot_aria: "批量处理界面预览",
    story_aria: "Pixkit 本地图片处理",
    story_alt: "Pixkit 批量图片本地处理流程",
    story_h2a: "图片留在设备里，",
    story_h2b: "处理速度留给你。",
    story_p: "转换、压缩、调整尺寸与裁剪都在当前浏览器中完成。无需等待上传，也不会改变原始图片。",
    story_li1: "批量处理",
    story_li2: "原图不修改",
    story_li3: "结果打包下载",
  },
  en: {
    net_md: "Markdown",
    net_img: "Pixkit Image Tools",
    net_zip: "File Compress",
    net_pdf: "PDF Tools",
    net_bg: "AI Cutout",
    net_scan: "Document Scan",
    net_idphoto: "ID Photo",
    net_restore: "Photo Restore",
    net_watermark: "Watermark Remover",
  net_devtools: "Devtools",
    nav_tools: "Batch tools",
    nav_features: "Features",
    nav_guides: "Guides",
    nav_privacy_pill: "● Images never leave your device",
    home_breadcrumb: "Home",
    picker_title: "Choose a tool",
    picker_desc: "Pick a tool, add your images and start batch processing.",
    tool_format_tag: "Default",
    tool_format_title: "Convert format",
    tool_format_desc: "JPG, PNG, WebP, AVIF",
    tool_compress_tag: "Popular",
    tool_compress_title: "Compress",
    tool_compress_desc: "Smaller files, same clarity",
    tool_resize_tag: "Batch",
    tool_resize_title: "Resize",
    tool_resize_desc: "Unify image width",
    tool_crop_tag: "Edit",
    tool_crop_title: "Crop & rotate",
    tool_crop_desc: "Unify ratio and orientation",
    tool_brand_tag: "More",
    tool_brand_title: "Watermark & rename",
    tool_brand_desc: "Add watermarks and tidy filenames",
    feedback: "Feedback",
    privacy_link: "Privacy",
    home_link: "Home",
    brand_home: "Pixkit home",
    nav_main: "Main navigation",
    breadcrumb: "Breadcrumb",
    picker_aria: "Choose an image tool",
    dropzone_aria: "Image upload area — press Enter to browse or drop files here",
    dropzone_strong: "Drop images here",
    dropzone_small: "Batch selection supported — images never leave your device",
    dropzone_pick: "Choose images",
    dropzone_folder: "Choose folder",
    dropzone_paste: "Paste images (Ctrl+V)",
    download_zip: "Download all as ZIP ↓",
    download_result: "Download result ↓",
    assurance_batch: "Batch selection supported",
    assurance_local: "Images never leave your device",
    assurance_formats: "Main formats JPG · PNG · WebP · AVIF",
    assurance_import: "Import BMP · ICO · SVG",
    workspace_back: "Back to upload",
    workspace_add: "Add more",
    status_ready: "Ready",
    status_working_prefix: "Processing",
    status_done_suffix: "done",
    images_count: "images",
    total_size: "Total",
    fmt_title: "Choose output format",
    fmt_hint: "For transparency pick PNG or WebP",
    fmt_label: "Output format",
    fmt_keep: "Keep original format",
    fmt_png: "PNG (keeps transparency)",
    fmt_browser_no: " (cannot export in this browser)",
    fmt_jpg_hint: "Best photo compatibility",
    fmt_png_hint: "Keeps transparency",
    fmt_webp_hint: "Balanced size and quality",
    fmt_webp_hint_no: "Not supported in this browser",
    fmt_avif_hint: "Next-gen compression",
    fmt_avif_hint_no: "Not supported in this browser",
    jpg_no_alpha: "JPG does not support transparency — transparent areas will be filled with white on export.",
    cmp_title: "Control compression strength",
    cmp_hint: "Higher values keep more detail",
    cmp_label: "Compressed format",
    cmp_jpg: "JPG (photo-friendly)",
    cmp_png: "PNG (keeps transparency)",
    cmp_webp: "WebP (recommended)",
    cmp_avif: "AVIF (smaller files)",
    quality_label: "Image quality",
    quality_small: "Smaller file",
    quality_rec: "75–85% recommended",
    quality_high: "Higher quality",
    png_note: "PNG uses lossless encoding, so the quality slider barely changes the size when keeping the original format. Pick WebP to shrink files noticeably.",
    rs_title: "Resize",
    rs_hint: "Scale down proportionally, never upscale",
    rs_limit: "Limit max width",
    rs_max_width: "Max width (pixels)",
    crop_title: "Crop images",
    crop_hint: "Pick a ratio first, then size and format",
    crop_ratio_aria: "Common crop ratios",
    crop_free: "Free",
    crop_custom: "Custom",
    crop_size_title: "Output size",
    crop_px: "pixels",
    crop_width: "Width",
    crop_height: "Height",
    crop_focus_label: "Kept area position",
    crop_focus_hint: "Click the canvas on the left, or use the 3×3 grid for precision",
    crop_focus_aria: "Kept area position",
    crop_pos_tl: "Top left",
    crop_pos_top: "Top",
    crop_pos_tr: "Top right",
    crop_pos_left: "Left",
    crop_pos_center: "Center",
    crop_pos_right: "Right",
    crop_pos_bl: "Bottom left",
    crop_pos_bottom: "Bottom",
    crop_pos_br: "Bottom right",
    crop_pos_aria: "Crop position: ",
    crop_rotate: "Rotate",
    rotate_aria: "Rotation angle",
    crop_flip: "Flip",
    flip_aria: "Flip image",
    flip_h: "Flip horizontal",
    flip_v: "Flip vertical",
    crop_save_format: "Save format",
    crop_apply_current: "✓ Apply to this image",
    crop_apply_all: "✓✓ Apply to all images",
    brand_title: "Naming & watermark",
    brand_hint: "Tidy up output files",
    brand_prefix: "Filename prefix",
    brand_prefix_ph: "e.g. product",
    brand_text_label: "Text watermark (bottom right)",
    brand_text_ph: "Optional, e.g. © Your Brand",
    brand_img_label: "Image watermark (top right)",
    brand_img_change: "Replace watermark image",
    brand_img_pick: "Choose watermark image",
    brand_img_size: "Watermark image size",
    brand_img_opacity: "Watermark image opacity",
    estimate_output: "Estimated output",
    estimate_preview: "Live preview",
    estimate_note: "Reference only before processing — actual size depends on the exported result",
    estimate_preview_note: "The preview only shows in thumbnails; the final file is generated after processing",
    item_ready: "Pending",
    item_working: "Working",
    item_done: "Done",
    item_error: "Failed",
    download_one: "Download this ↓",
    download_current: "Download current image ↓",
    crop_stage_tip: "Click the canvas to choose the area to keep",
    notice_done_fail: "{ok} processed, {fail} failed. See each image card for the reason.",
    notice_done_kept: "{ok} images processed; {kept} stayed the same size after compression (usually lossless PNG) and kept the original file. Pick WebP output for smaller files.",
    notice_done_fallback: "{ok} images processed; {fb} were auto-exported to a compatible format because their original format is import-only or cannot be encoded here.",
    notice_done_plain: "{ok} images processed and ready — click Download to save.",
    title_done: "✓ {ok} images processed · Pixkit",
    notice_zip_done: "{n} processed results were zipped and the download has started.",
    notice_zip_failed: "ZIP packaging did not finish — try again later or use single downloads.",
    notice_switch_zip: "ZIP packaging is in progress — download first before switching tools.",
    notice_switch_busy: "The current batch is still running — switch tools after it finishes.",
    notice_max: "Up to {max} images at a time — process or remove some before adding more.",
    notice_added_large: "Added {ok} images; {large} of them are large and may take longer and use more memory.",
    notice_added_skipped: " {skipped} files were not added.",
    notice_added_over: " Up to {max} images — {over} were ignored.",
    notice_added_dup: "Added {ok} images; skipped {dup} duplicates and {unsupported} unsupported files{failed}{over}.",
    notice_added_dup_failed: ", plus {failed} that this browser could not read",
    notice_added_none: "No new readable images found — check the file formats and try again.",
    brand_img_unsupported: "This watermark image format is not supported. Please choose PNG, WebP, JPG, SVG, BMP or ICO.",
    brand_img_added: "Watermark image added",
    brand_img_added_suffix: " — you can keep adjusting size and opacity.",
    brand_subject: "Pixkit feedback",
    crop_saved: "Saved crop settings for",
    crop_saved_suffix: "",
    crop_applied_all_prefix: "Crop settings applied to all",
    crop_applied_all_suffix: "images.",
    canvas_error: "The browser could not create a canvas",
    read_error: "Could not read the image",
    process_failed: "Processing failed",
    features_local_num: "100%",
    features_local_title: "Local processing",
    features_local_text: "Images stay on your device — no server involved.",
    features_tools_num: "5",
    features_tools_title: "Core tools",
    features_tools_text: "One focused task at a time; settings and results never mix.",
    features_free_num: "∞",
    features_free_title: "Unlimited",
    features_free_text: "No sign-up — open the page and start.",
    guide_heading: "Batch image processing in three steps",
    guide_sub: "Everything runs in your browser; originals are never modified.",
    format_strip_title: "Main output formats",
    format_strip_note: "BMP, ICO and SVG can be imported and converted",
    faq_title: "Frequently asked questions",
    related_label: "Related tools",
    related_title: "Keep working on these images",
    tasks_label: "Common tasks",
    tasks_title: "Finish a specific image task directly",
    footer_brand: "Image tools by AIXUNO",
    footer_net_aria: "Aixuno network",
    footer_info_aria: "Site information",
    footer_guides: "Guides",
    footer_about: "About",
    footer_contact: "Contact",
    footer_privacy: "Privacy",
    footer_terms: "Terms",
    footer_disclaimer: "Disclaimer",
    footer_changelog: "Changelog",
    footer_tagline: "Privacy first · processed locally in your browser",
    shot_alt: "Batch workspace: five images imported at once with sizes and volumes shown, plus total after compression",
    shot_caption: "Import many images at once — every size and volume is visible, before and after compression at a glance.",
    shot_aria: "Batch workspace preview",
    story_aria: "Pixkit local image processing",
    story_alt: "Pixkit local batch image processing workflow",
    story_h2a: "Images stay on your device, ",
    story_h2b: "speed stays with you.",
    story_p: "Convert, compress, resize and crop — all in your browser. No upload waiting, no changes to originals.",
    story_li1: "Batch processing",
    story_li2: "Originals untouched",
    story_li3: "Download results as ZIP",
  },
} as const;

export type DictKey = keyof typeof DICT.zh;

type I18nValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: DictKey) => string;
};

const LocaleContext = createContext<I18nValue>({
  locale: "zh",
  setLocale: () => undefined,
  t: (key) => DICT.zh[key],
});

export function LocaleProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  /**
   * 服务端渲染语言：由 [locale]/layout 按路由子树传入（zh → "zh"，
   * 其余语言 UI 走英文层）。不传时保持 "zh"（root 布局外的页面）。
   */
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale ?? "zh");

  useEffect(() => {
    // URL 语言子树优先：/ko/ /ja/ /fr/ /de/ 的 UI 固定英文层，
    // /zh/ /en/ 就地切换；localStorage 仅在无语言前缀的路径上生效。
    const seg = window.location.pathname.replace(/^\/+/, "").split("/")[0];
    if (seg === "zh" || seg === "en") {
      setLocaleState(seg);
      return;
    }
    if (seg === "ko" || seg === "ja" || seg === "fr" || seg === "de") {
      setLocaleState("en");
      return;
    }
    try {
      const saved = localStorage.getItem(LOCALE_KEY) as Locale | null;
      if (saved === "en" || saved === "zh") {
        setLocaleState(saved);
        return;
      }
      if ((navigator.language || "").toLowerCase().startsWith("en")) setLocaleState("en");
    } catch {
      // localStorage unavailable
    }
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      setLocale: (next) => {
        try {
          localStorage.setItem(LOCALE_KEY, next);
        } catch {
          // localStorage unavailable
        }
        setLocaleState(next);
      },
      t: (key) => DICT[locale][key] ?? DICT.zh[key] ?? key,
    }),
    [locale],
  );

  // Keep <html lang> in sync with the active locale for a11y and hinting.
  // 静态导出已按 URL 子树标记 ko 等其他语言（fix-lang.cjs）——
  // 客户端状态只有 zh|en，不要覆写那些标记。
  useEffect(() => {
    const current = document.documentElement.lang;
    if (current !== "zh-CN" && current !== "en" && current !== "") return;
    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
  }, [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n() {
  return useContext(LocaleContext);
}

export function LangSwitch() {
  const { locale, setLocale } = useI18n();
  // 服务端渲染六语子树（/zh/ /en/ /ko/ /ja/ /fr/ /de/）；zh/en 支持客户端
  // 就地切换，其余语言跳转到对应 URL 子树。下拉式交互对齐主站 aixuno.com。
  const clientLangs: Locale[] = ["zh", "en"];
  const urlLangs = ["zh", "en", "ko", "ja", "fr", "de"] as const;
  const labelOf = (l: string) =>
    l === "zh" ? "中文" :
    l === "en" ? "EN" :
    l === "ko" ? "한국어" :
    l === "ja" ? "日本語" :
    l === "fr" ? "FR" : "DE";
  const go = (l: string) => {
    const path = window.location.pathname.replace(/^\/(zh|en|ko|ja|fr|de)(?=\/|$)/, "");
    window.location.assign(`/${l}${path || "/"}`);
  };
  const activeOf = (l: string) => {
    if ((clientLangs as string[]).includes(l)) return locale === l;
    if (typeof document !== "undefined" && document.documentElement.lang.startsWith(l)) return true;
    return false;
  };
  const [urlLang, setUrlLang] = useState<string>("");
  useEffect(() => {
    const seg = window.location.pathname.replace(/^\/+/, "").split("/")[0];
    if (urlLangs.includes(seg as (typeof urlLangs)[number])) setUrlLang(seg);
    else setUrlLang("");
  }, []);
  const display = locale === "zh" && !urlLang ? "zh" : locale === "zh" && urlLang === "zh" ? "zh" : locale;
  return (
    <span className="langdrop relative ml-auto flex shrink-0 pr-1">
      <button
        type="button"
        aria-haspopup="true"
        className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-[13px] font-semibold text-gray-700 transition-colors hover:border-gray-900 hover:text-gray-900"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3.5 w-3.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        {labelOf(display === "en" && urlLang && urlLang !== "en" ? urlLang : display)}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-3 w-3">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className="langdrop__menu invisible absolute right-0 top-[calc(100%+8px)] z-50 min-w-[150px] rounded-xl border border-gray-200 bg-white p-1.5 opacity-0 shadow-[0_12px_32px_rgba(0,0,0,0.14)] transition-opacity focus-within:visible focus-within:opacity-100 hover:visible hover:opacity-100">
        {urlLangs.map((l) => {
          const isClient = (clientLangs as string[]).includes(l);
          return (
            <button
              key={l}
              type="button"
              onClick={() => (isClient ? setLocale(l as Locale) : go(l))}
              aria-current={activeOf(l) || undefined}
              className={`block w-full rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                activeOf(l)
                  ? "bg-gray-900/5 font-bold text-gray-900"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              {labelOf(l)}
            </button>
          );
        })}
      </div>
    </span>
  );
}
