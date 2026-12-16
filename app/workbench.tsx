"use client";

import { ChangeEvent, DragEvent, PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { absoluteUrl } from "./site-config";
import { homeContent, type ToolId } from "./tool-content";
import { getToolContent, getHomeContent, getTaskPages, normalizeLocale } from "./i18n-content";
import { GUIDES, guideCopy } from "./guides/guide-data";

type SourceItem = {
  id: string;
  file: File;
  url: string;
  width: number;
  height: number;
  status: "ready" | "working" | "done" | "error";
  result?: Blob;
  resultUrl?: string;
  outputName?: string;
  outputWidth?: number;
  outputHeight?: number;
  message?: string;
};

export type Format = "original" | "image/jpeg" | "image/png" | "image/webp" | "image/avif";
type CropRatio = "none" | "custom" | "1:1" | "4:3" | "3:4" | "16:9" | "9:16";
type CropFocus = "top-left" | "top" | "top-right" | "left" | "center" | "right" | "bottom-left" | "bottom" | "bottom-right";
type Tool = ToolId;
type CropSettings = {
  ratio: CropRatio;
  focus: CropFocus;
  rotation: number;
  flipHorizontal: boolean;
  flipVertical: boolean;
  width: number;
  height: number;
  format: Format;
};

const defaultCropSettings: CropSettings = {
  ratio: "1:1",
  focus: "center",
  rotation: 0,
  flipHorizontal: false,
  flipVertical: false,
  width: 1080,
  height: 1080,
  format: "original",
};

const formatExt: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};
const outputMimeTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const supportedMimeTypes = new Set([
  ...outputMimeTypes,
  "image/jpg",
  "image/bmp",
  "image/x-ms-bmp",
  "image/x-icon",
  "image/vnd.microsoft.icon",
  "image/svg+xml",
]);
const acceptedInputTypes = ".jpg,.jpeg,.png,.webp,.avif,.bmp,.ico,.svg";
const MAX_IMAGES = 50;

function prettyBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
}

function sourceKey(file: File) {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

function isSupportedImage(file: File) {
  return supportedMimeTypes.has(file.type) || /\.(jpe?g|png|webp|avif|bmp|ico|svg)$/i.test(file.name);
}

function loadBitmap(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read this image"));
    };
    image.src = url;
  });
}

function canvasBlob(canvas: HTMLCanvasElement, type: string, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob && blob.type === type ? resolve(blob) : reject(new Error(`${type.split("/")[1].toUpperCase()} encoding is not supported by this browser`))),
      type,
      quality,
    );
  });
}

function supportsCanvasFormat(type: string) {
  return new Promise<boolean>((resolve) => {
    const canvas = document.createElement("canvas");
    canvas.width = 2;
    canvas.height = 2;
    canvas.toBlob((blob) => resolve(blob?.type === type), type, 0.8);
  });
}

function crc32(data: Uint8Array) {
  let crc = -1;
  for (const byte of data) {
    crc ^= byte;
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ -1) >>> 0;
}

function u16(value: number) {
  return [value & 255, (value >>> 8) & 255];
}

function u32(value: number) {
  return [value & 255, (value >>> 8) & 255, (value >>> 16) & 255, (value >>> 24) & 255];
}

async function makeZip(files: { name: string; blob: Blob }[]) {
  const encoder = new TextEncoder();
  const chunks: Uint8Array<ArrayBuffer>[] = [];
  const central: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  for (const file of files) {
    const name = encoder.encode(file.name);
    const data = new Uint8Array(await file.blob.arrayBuffer());
    const crc = crc32(data);
    const local = new Uint8Array([
      ...u32(0x04034b50), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0),
      ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0), ...name,
    ]);
    chunks.push(local, data);
    central.push(new Uint8Array([
      ...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0),
      ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(name.length), ...u16(0), ...u16(0),
      ...u16(0), ...u16(0), ...u32(0), ...u32(offset), ...name,
    ]));
    offset += local.length + data.length;
  }
  const centralSize = central.reduce((sum, part) => sum + part.length, 0);
  const end = new Uint8Array([
    ...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(files.length), ...u16(files.length),
    ...u32(centralSize), ...u32(offset), ...u16(0),
  ]);
  return new Blob([...chunks, ...central, end], { type: "application/zip" });
}

function triggerDownload(url: string, name: string) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function ImageWorkbench({ initialTool = "format", initialFormat = "image/webp", homePage = false, pageContent }: { initialTool?: Tool; initialFormat?: Format; homePage?: boolean; pageContent?: typeof homeContent } = {}) {
  // 语言：工具卡/相关工具/切换逻辑按 locale 取内容（zh 为兜底）
  const locale = normalizeLocale(useLocale());
  // 双语硬编码文案：zh 中文，其余语言英文（与内容层回退策略一致）
  const isZh = locale === "zh";
  const L = (zh: string, en: string) => (isZh ? zh : en);
  const tc = (id: ToolId) => getToolContent(id, locale);
  const [items, setItems] = useState<SourceItem[]>([]);
  const [format, setFormat] = useState<Format>(initialFormat);
  const [compressFormat, setCompressFormat] = useState<Format>("original");
  const [quality, setQuality] = useState(82);
  const [resize, setResize] = useState(false);
  const [width, setWidth] = useState(1600);
  const [crop, setCrop] = useState<CropRatio>("1:1");
  const [cropFocus, setCropFocus] = useState<CropFocus>("center");
  const [rotation, setRotation] = useState(0);
  const [flipHorizontal, setFlipHorizontal] = useState(false);
  const [flipVertical, setFlipVertical] = useState(false);
  const [cropWidth, setCropWidth] = useState(1080);
  const [cropHeight, setCropHeight] = useState(1080);
  const [cropFormat, setCropFormat] = useState<Format>("original");
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [cropSettingsById, setCropSettingsById] = useState<Record<string, CropSettings>>({});
  const [rename, setRename] = useState("image");
  const [watermark, setWatermark] = useState("");
  const [watermarkImage, setWatermarkImage] = useState<File | null>(null);
  const [watermarkImageUrl, setWatermarkImageUrl] = useState("");
  const [watermarkOpacity, setWatermarkOpacity] = useState(70);
  const [watermarkScale, setWatermarkScale] = useState(22);
  const [activeTool, setActiveTool] = useState<Tool>(initialTool);
  const [customContent, setCustomContent] = useState(pageContent);
  const [showHomeContent, setShowHomeContent] = useState(homePage);
  const [busy, setBusy] = useState(false);
  const [zipBusy, setZipBusy] = useState(false);
  const [encodingSupport, setEncodingSupport] = useState<{ webp: boolean; avif: boolean } | null>(null);
  const [processedCount, setProcessedCount] = useState(0);
  const [notice, setNotice] = useState<{ text: string; tone: "info" | "warning" | "success" } | null>(null);
  const [celebrate, setCelebrate] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadFlash, setDownloadFlash] = useState(false);
  const [panelVisible, setPanelVisible] = useState(true);
  const [spotlight, setSpotlight] = useState(-1);
  const spotlightRef = useRef(-1);
  const celebrateTimer = useRef<number | null>(null);
  const downloadFlashTimer = useRef<number | null>(null);

  // 操作面板离开视口时，右下角悬浮按钮接管「开始处理 / 下载」入口
  useEffect(() => {
    if (!items.length) {
      setPanelVisible(true);
      return;
    }
    const frame = requestAnimationFrame(() => {
      const panel = document.querySelector(".editor-action-panel");
      if (!panel) {
        setPanelVisible(true);
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => setPanelVisible(entries[0].isIntersecting),
        { threshold: 0.15 },
      );
      observer.observe(panel);
    });
    return () => cancelAnimationFrame(frame);
  }, [items.length, busy]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const watermarkInputRef = useRef<HTMLInputElement>(null);
  const itemsRef = useRef<SourceItem[]>([]);
  const lockedRef = useRef(false);
  const addFilesRef = useRef<(list: FileList | File[]) => Promise<void>>(async () => undefined);
  const locked = busy || zipBusy;
  addFilesRef.current = addFiles;

  useEffect(() => { itemsRef.current = items; }, [items]);
  useEffect(() => { lockedRef.current = locked; }, [locked]);
  useEffect(() => {
    let active = true;
    Promise.all([supportsCanvasFormat("image/webp"), supportsCanvasFormat("image/avif")]).then(([webp, avif]) => {
      if (!active) return;
      setEncodingSupport({ webp, avif });
      setFormat((current) => (current === "image/webp" && !webp) || (current === "image/avif" && !avif) ? "image/jpeg" : current);
      setCompressFormat((current) => (current === "image/webp" && !webp) || (current === "image/avif" && !avif) ? "original" : current);
    });
    return () => { active = false; };
  }, []);
  useEffect(() => () => itemsRef.current.forEach((item) => {
    URL.revokeObjectURL(item.url);
    if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
  }), []);
  useEffect(() => () => {
    if (watermarkImageUrl) URL.revokeObjectURL(watermarkImageUrl);
  }, [watermarkImageUrl]);
  useEffect(() => {
    setItems((current) => {
      if (!current.some((item) => item.result || item.resultUrl || item.status !== "ready")) return current;
      return current.map((item) => {
        if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
        return { ...item, status: "ready", result: undefined, resultUrl: undefined, outputName: undefined, outputWidth: undefined, outputHeight: undefined, message: undefined };
      });
    });
    setProcessedCount(0);
  }, [activeTool, compressFormat, crop, cropFocus, cropFormat, cropHeight, cropWidth, flipHorizontal, flipVertical, format, quality, rename, resize, rotation, watermark, watermarkImage, watermarkOpacity, watermarkScale, width]);
  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const images = Array.from(event.clipboardData?.files || []).filter((file) => file.type.startsWith("image/"));
      if (images.length) addFilesRef.current(images);
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  const totalSize = useMemo(() => items.reduce((sum, item) => sum + item.file.size, 0), [items]);
  const done = items.filter((item) => item.status === "done");
  const resultSize = done.reduce((sum, item) => sum + (item.result?.size || 0), 0);
  const activeItem = items.find((item) => item.id === activeItemId) || items[0] || null;
  const activeIndex = activeItem ? items.findIndex((item) => item.id === activeItem.id) : -1;

  function currentCropSettings(): CropSettings {
    return {
      ratio: crop,
      focus: cropFocus,
      rotation,
      flipHorizontal,
      flipVertical,
      width: Math.max(1, cropWidth || 1),
      height: Math.max(1, cropHeight || 1),
      format: cropFormat,
    };
  }

  function loadCropSettings(itemId: string) {
    const next = cropSettingsById[itemId] || defaultCropSettings;
    setCrop(next.ratio);
    setCropFocus(next.focus);
    setRotation(next.rotation);
    setFlipHorizontal(next.flipHorizontal);
    setFlipVertical(next.flipVertical);
    setCropWidth(next.width);
    setCropHeight(next.height);
    setCropFormat(next.format);
    setActiveItemId(itemId);
  }

  function saveCurrentCropSettings() {
    if (!activeItem) return;
    const next = currentCropSettings();
    setCropSettingsById((current) => ({ ...current, [activeItem.id]: next }));
    setNotice({ tone: "info", text: L(`已保存“${activeItem.file.name}”的裁剪设置。`, `Crop settings saved for “${activeItem.file.name}”.`) });
  }

  function applyCropSettingsToAll() {
    const next = currentCropSettings();
    setCropSettingsById(Object.fromEntries(items.map((item) => [item.id, next])));
    setNotice({ tone: "info", text: L(`当前裁剪设置已应用到全部 ${items.length} 张图片。`, `Crop settings applied to all ${items.length} images.`) });
  }

  function selectCropItem(itemId: string) {
    if (locked || itemId === activeItem?.id) return;
    if (activeItem) {
      const snapshot = currentCropSettings();
      setCropSettingsById((current) => ({ ...current, [activeItem.id]: snapshot }));
    }
    loadCropSettings(itemId);
  }

  function moveCropItem(direction: -1 | 1) {
    const next = items[activeIndex + direction];
    if (next) selectCropItem(next.id);
  }

  function setCropFocusFromPreview(event: PointerEvent<HTMLDivElement>) {
    if (locked || crop === "none" || activeItem?.resultUrl) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const horizontal = x < 1 / 3 ? "left" : x > 2 / 3 ? "right" : "center";
    const vertical = y < 1 / 3 ? "top" : y > 2 / 3 ? "bottom" : "center";
    const nextFocus = vertical === "center"
      ? horizontal
      : horizontal === "center"
        ? vertical
        : `${vertical}-${horizontal}`;
    setCropFocus(nextFocus as CropFocus);
  }
  const estimate = useMemo(() => {
    if (!items.length) return null;
    let ratio = 1;
    let detail = L("实际结果取决于图片内容", "Actual output depends on image content");
    if (activeTool === "format") {
      ratio = format === "image/avif" ? 0.5 : format === "image/webp" ? 0.68 : format === "image/jpeg" ? 0.78 : format === "image/png" ? 1.05 : 1;
      detail = format === "original" ? L("保持原格式重新生成", "Re-encoded in the original format") : format === "image/jpeg" ? L("预计输出为 JPG；透明区域会填充为白色", "Expected JPG output; transparency filled with white") : L(`预计输出为 ${formatExt[format]?.toUpperCase() || "原格式"}`, `Expected output: ${formatExt[format]?.toUpperCase() || "original format"}`);
    } else if (activeTool === "compress") {
      ratio = Math.max(0.18, Math.min(0.96, 0.12 + Math.pow(quality / 100, 1.7) * 0.84));
      if (compressFormat === "image/webp") ratio *= 0.82;
      if (compressFormat === "image/avif") ratio *= 0.65;
      if (compressFormat === "image/png") ratio *= 1.05;
      detail = L(`${compressFormat === "original" ? "保持原格式" : `输出 ${formatExt[compressFormat].toUpperCase()}`} · 当前质量 ${quality}%`, `${compressFormat === "original" ? "Keeping original format" : `Output ${formatExt[compressFormat].toUpperCase()}`} · quality ${quality}%`);
    } else if (activeTool === "resize") {
      const sourcePixels = items.reduce((sum, item) => sum + item.width * item.height, 0);
      const outputPixels = items.reduce((sum, item) => {
        const scale = resize && item.width > width ? width / item.width : 1;
        return sum + item.width * item.height * scale * scale;
      }, 0);
      ratio = sourcePixels ? outputPixels / sourcePixels : 1;
      detail = resize ? L(`最大宽度 ${width}px，保持原比例`, `Max width ${width}px, aspect kept`) : L("尚未启用尺寸限制", "Width limit not enabled");
    } else if (activeTool === "crop") {
      const focusLabel: Record<CropFocus, string> = isZh ? {
        "top-left": "左上", top: "上方", "top-right": "右上",
        left: "左侧", center: "居中", right: "右侧",
        "bottom-left": "左下", bottom: "下方", "bottom-right": "右下",
      } : {
        "top-left": "top-left", top: "top", "top-right": "top-right",
        left: "left", center: "center", right: "right",
        "bottom-left": "bottom-left", bottom: "bottom", "bottom-right": "bottom-right",
      };
      const flips = [flipHorizontal && L("水平翻转", "flip horizontal"), flipVertical && L("垂直翻转", "flip vertical")].filter(Boolean).join(" · ");
      detail = L(`${crop === "none" ? "保持原比例" : `${focusLabel[cropFocus]}裁剪为 ${crop}`} · 旋转 ${rotation}°${flips ? ` · ${flips}` : ""}`, `${crop === "none" ? "Original ratio kept" : `Crop to ${crop} from ${focusLabel[cropFocus]}`} · rotate ${rotation}°${flips ? ` · ${flips}` : ""}`);
    } else {
      const watermarkTypes = [watermarkImage && L("图片", "image"), watermark.trim() && L("文字", "text")].filter(Boolean).join(" + ");
      detail = watermarkTypes ? L(`缩略图正在预览${watermarkTypes}水印`, `Thumbnails preview the ${watermarkTypes} watermark`) : L("添加文字或图片后可即时预览水印", "Add text or an image to preview the watermark");
    }
    return {
      bytes: Math.max(1, Math.round(totalSize * ratio)),
      detail,
      showSize: activeTool === "format" || activeTool === "compress" || activeTool === "resize",
    };
  }, [activeTool, compressFormat, crop, cropFocus, flipHorizontal, flipVertical, format, items, quality, resize, rotation, totalSize, watermark, watermarkImage, width]);

  function outputDimensions(item: SourceItem) {
    let outputWidth = item.width;
    let outputHeight = item.height;
    const cropSettings = item.id === activeItem?.id
      ? currentCropSettings()
      : cropSettingsById[item.id] || defaultCropSettings;
    if (activeTool === "crop" && cropSettings.ratio === "custom") {
      outputWidth = cropSettings.width;
      outputHeight = cropSettings.height;
    } else if (activeTool === "crop" && cropSettings.ratio !== "none") {
      const [ratioWidth, ratioHeight] = cropSettings.ratio.split(":").map(Number);
      const targetRatio = ratioWidth / ratioHeight;
      if (outputWidth / outputHeight > targetRatio) outputWidth = Math.round(outputHeight * targetRatio);
      else outputHeight = Math.round(outputWidth / targetRatio);
    }
    if (activeTool === "resize" && resize && width > 0 && outputWidth > width) {
      const scale = width / outputWidth;
      outputWidth = Math.round(outputWidth * scale);
      outputHeight = Math.round(outputHeight * scale);
    }
    if (activeTool === "crop" && (cropSettings.rotation === 90 || cropSettings.rotation === 270)) [outputWidth, outputHeight] = [outputHeight, outputWidth];
    return { width: Math.max(1, outputWidth), height: Math.max(1, outputHeight) };
  }

  // 页面有两层滚动：外层 window + 内部容器 .editor-shell，两层都要滚到位。
  // 目标：把操作面板的底部对齐到视口底部（留 24px 余量），
  // 开始处理/下载按钮落在第一屏下方，上方保留图片网格与参数区。
  function scrollPanelIntoView() {
    const panel = document.querySelector(".editor-action-panel");
    if (!panel) return;
    const shell = panel.closest(".editor-shell");
    if (shell) {
      const shellRect = shell.getBoundingClientRect();
      const panelRect = panel.getBoundingClientRect();
      const target = shell.scrollTop + (panelRect.bottom - shellRect.top) - shell.clientHeight + 24;
      shell.scrollTo({ top: Math.max(0, target), behavior: "auto" });
    }
    const panelRectAbs = panel.getBoundingClientRect();
    const panelBottomAbs = panelRectAbs.bottom + window.scrollY;
    window.scrollTo({ top: Math.max(0, panelBottomAbs - window.innerHeight + 24), behavior: "auto" });
  }

  async function addFiles(list: FileList | File[]) {
    if (lockedRef.current) return;
    const remaining = MAX_IMAGES - itemsRef.current.length;
    if (remaining <= 0) {
      setNotice({ tone: "warning", text: L(`最多同时处理 ${MAX_IMAGES} 张图片，请先处理或移除部分图片后再添加。`, `Up to ${MAX_IMAGES} images at a time — process or remove some before adding more.`) });
      return;
    }
    const incoming = Array.from(list);
    const unsupportedCount = incoming.filter((file) => !isSupportedImage(file)).length;
    const existing = new Set(itemsRef.current.map((item) => sourceKey(item.file)));
    let duplicateCount = 0;
    let files = incoming.filter((file) => {
      if (!isSupportedImage(file)) return false;
      const key = sourceKey(file);
      if (existing.has(key)) {
        duplicateCount++;
        return false;
      }
      existing.add(key);
      return true;
    });
    const overCount = Math.max(0, files.length - remaining);
    if (overCount) files = files.slice(0, remaining);
    const loaded = await Promise.all(files.map(async (file, index) => {
      try {
        const image = await loadBitmap(file);
        return {
          id: `${Date.now()}-${index}-${file.name}`,
          file,
          url: URL.createObjectURL(file),
          width: image.naturalWidth,
          height: image.naturalHeight,
          status: "ready" as const,
        };
      } catch {
        return null;
      }
    }));
    const valid = loaded.filter(Boolean) as SourceItem[];
    const failedCount = files.length - valid.length;
    const largeCount = valid.filter((item) => item.file.size > 30 * 1024 * 1024 || item.width * item.height > 40_000_000).length;
    setItems((current) => [...current, ...valid]);
    if (!activeItemId && valid[0]) setActiveItemId(valid[0].id);
    const skipped = duplicateCount + unsupportedCount + failedCount + overCount;
    if (largeCount) {
      setNotice({ tone: "warning", text: L(`已添加 ${valid.length} 张图片，其中 ${largeCount} 张为大图，处理时可能需要更长时间和更多内存。${skipped ? `另有 ${skipped} 个文件未加入。` : ""}${overCount ? `最多 ${MAX_IMAGES} 张，已忽略 ${overCount} 张图片。` : ""}`, `Added ${valid.length} image${valid.length === 1 ? "" : "s"}, ${largeCount} of them large — processing may take longer and use more memory.${skipped ? ` ${skipped} file${skipped === 1 ? "" : "s"} skipped.` : ""}${overCount ? ` Max ${MAX_IMAGES}; ${overCount} ignored.` : ""}`) });
    } else if (skipped) {
      setNotice({ tone: "warning", text: L(`已添加 ${valid.length} 张图片；跳过 ${duplicateCount} 张重复图片、${unsupportedCount} 个不支持的文件${failedCount ? `，另有 ${failedCount} 张当前浏览器无法读取` : ""}${overCount ? `；最多 ${MAX_IMAGES} 张，已忽略 ${overCount} 张图片` : ""}。`, `Added ${valid.length} image${valid.length === 1 ? "" : "s"}; skipped ${duplicateCount} duplicate${duplicateCount === 1 ? "" : "s"}, ${unsupportedCount} unsupported file${unsupportedCount === 1 ? "" : "s"}${failedCount ? `, ${failedCount} unreadable by this browser` : ""}${overCount ? `; max ${MAX_IMAGES}, ${overCount} ignored` : ""}.`) });
    } else if (valid.length) {
      setNotice(null);
    } else {
      setNotice({ tone: "warning", text: L("没有找到可读取的新图片，请检查文件格式后重试。", "No readable new images found — check the file format and try again.") });
    }

    // 文件加入后把「开始处理」按钮滚入视野，避免操作按钮落在第二三屏
    if (valid.length) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          scrollPanelIntoView();
          // 图片卡片渲染会改变布局高度，二次校验按钮确实进入了视口
          setTimeout(() => {
            const button = document.querySelector(".editor-start");
            if (!button) return;
            const rect = button.getBoundingClientRect();
            const inView = rect.top >= 0 && rect.bottom <= window.innerHeight;
            if (!inView) scrollPanelIntoView();
          }, 650);
        }, 400);
      });
    }
  }

  function onChoose(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
    event.target.value = "";
  }

  function onWatermarkImageChoose(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!isSupportedImage(file)) {
      setNotice({ tone: "warning", text: L("这张水印图片格式不受支持，请选择 PNG、WebP、JPG、SVG、BMP 或 ICO。", "Unsupported watermark image format — use PNG, WebP, JPG, SVG, BMP or ICO.") });
      return;
    }
    const url = URL.createObjectURL(file);
    setWatermarkImage(file);
    setWatermarkImageUrl(url);
    setNotice({ tone: "info", text: L(`已添加图片水印“${file.name}”，可继续调整大小和透明度。`, `Watermark image “${file.name}” added — adjust size and opacity as needed.`) });
  }

  function clearWatermarkImage() {
    setWatermarkImage(null);
    setWatermarkImageUrl("");
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  }

  function removeItem(id: string) {
    const removedIndex = items.findIndex((item) => item.id === id);
    const nextActive = items[removedIndex + 1] || items[removedIndex - 1] || null;
    setItems((current) => {
      const found = current.find((item) => item.id === id);
      if (found) {
        URL.revokeObjectURL(found.url);
        if (found.resultUrl) URL.revokeObjectURL(found.resultUrl);
      }
      return current.filter((item) => item.id !== id);
    });
    setCropSettingsById((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
    if (activeItemId === id) {
      if (nextActive) loadCropSettings(nextActive.id);
      else setActiveItemId(null);
    }
  }

  function clearItems() {
    items.forEach((item) => {
      URL.revokeObjectURL(item.url);
      if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
    });
    setItems([]);
    setActiveItemId(null);
    setCropSettingsById({});
    setProcessedCount(0);
    setNotice(null);
    document.title = L("Pixkit 批量图片压缩转换 - 免费在线，本地处理不上传", "Pixkit Batch Image Tools — Free Online, Local Processing");
  }

  async function transform(item: SourceItem, index: number) {
    const image = await loadBitmap(item.file);
    const itemCropSettings = item.id === activeItem?.id
      ? currentCropSettings()
      : cropSettingsById[item.id] || defaultCropSettings;
    const cropSetting = activeTool === "crop" ? itemCropSettings.ratio : "none";
    const resizeEnabled = activeTool === "resize" && resize;
    const turnSetting = activeTool === "crop" ? itemCropSettings.rotation : 0;
    const flipXSetting = activeTool === "crop" && itemCropSettings.flipHorizontal;
    const flipYSetting = activeTool === "crop" && itemCropSettings.flipVertical;
    let sx = 0;
    let sy = 0;
    let sw = image.naturalWidth;
    let sh = image.naturalHeight;
    const focusX = itemCropSettings.focus.includes("left") ? 0 : itemCropSettings.focus.includes("right") ? 1 : 0.5;
    const focusY = itemCropSettings.focus.startsWith("top") ? 0 : itemCropSettings.focus.startsWith("bottom") ? 1 : 0.5;
    if (cropSetting !== "none") {
      const [rw, rh] = cropSetting === "custom"
        ? [itemCropSettings.width, itemCropSettings.height]
        : cropSetting.split(":").map(Number);
      const target = rw / rh;
      if (sw / sh > target) {
        sw = sh * target;
        sx = (image.naturalWidth - sw) * focusX;
      } else {
        sh = sw / target;
        sy = (image.naturalHeight - sh) * focusY;
      }
    }
    const scale = resizeEnabled && width > 0 && sw > width ? width / sw : 1;
    const baseW = activeTool === "crop" && cropSetting === "custom"
      ? itemCropSettings.width
      : Math.max(1, Math.round(sw * scale));
    const baseH = activeTool === "crop" && cropSetting === "custom"
      ? itemCropSettings.height
      : Math.max(1, Math.round(sh * scale));
    const turn = ((turnSetting % 360) + 360) % 360;
    const sideways = turn === 90 || turn === 270;
    const canvas = document.createElement("canvas");
    canvas.width = sideways ? baseH : baseW;
    canvas.height = sideways ? baseW : baseH;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) throw new Error("Canvas context unavailable");
    const selectedFormat = activeTool === "format"
      ? format
      : activeTool === "compress"
        ? compressFormat
        : activeTool === "crop"
          ? itemCropSettings.format
          : "original";
    const originalType = item.file.type === "image/jpg" ? "image/jpeg" : (item.file.type || "image/png");
    const originalCanBeExported = outputMimeTypes.has(originalType);
    const requestedType = selectedFormat === "original" ? (originalCanBeExported ? originalType : "image/png") : selectedFormat;
    const targetType = requestedType === "image/avif" && encodingSupport?.avif === false
      ? (encodingSupport.webp ? "image/webp" : "image/png")
      : requestedType === "image/webp" && encodingSupport?.webp === false
        ? "image/png"
        : requestedType;
    if (targetType === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate((turn * Math.PI) / 180);
    context.scale(flipXSetting ? -1 : 1, flipYSetting ? -1 : 1);
    context.drawImage(image, sx, sy, sw, sh, -baseW / 2, -baseH / 2, baseW, baseH);
    context.setTransform(1, 0, 0, 1, 0, 0);
    if (activeTool === "brand" && watermarkImage) {
      const logo = await loadBitmap(watermarkImage);
      const maxWidth = canvas.width * watermarkScale / 100;
      const maxHeight = canvas.height * watermarkScale / 100;
      const scale = Math.min(maxWidth / logo.naturalWidth, maxHeight / logo.naturalHeight, 1);
      const logoWidth = Math.max(1, Math.round(logo.naturalWidth * scale));
      const logoHeight = Math.max(1, Math.round(logo.naturalHeight * scale));
      const padding = Math.max(12, Math.round(Math.min(canvas.width, canvas.height) * 0.025));
      context.save();
      context.globalAlpha = watermarkOpacity / 100;
      context.drawImage(logo, canvas.width - logoWidth - padding, padding, logoWidth, logoHeight);
      context.restore();
    }
    if (activeTool === "brand" && watermark.trim()) {
      const fontSize = Math.max(16, Math.round(Math.min(canvas.width, canvas.height) * 0.045));
      context.font = `600 ${fontSize}px system-ui, sans-serif`;
      context.textAlign = "right";
      context.textBaseline = "bottom";
      const padding = Math.max(16, Math.round(fontSize * 0.7));
      const metrics = context.measureText(watermark.trim());
      context.fillStyle = "rgba(10, 18, 30, .52)";
      context.fillRect(canvas.width - metrics.width - padding * 1.5, canvas.height - fontSize - padding * 1.4, metrics.width + padding, fontSize + padding);
      context.fillStyle = "#fff";
      context.fillText(watermark.trim(), canvas.width - padding, canvas.height - padding);
    }
    const outputQuality = activeTool === "compress" ? quality / 100 : 0.92;
    const blob = await canvasBlob(canvas, targetType, outputQuality);
    const ext = formatExt[targetType] || item.file.name.split(".").pop() || "png";
    const originalBase = item.file.name.replace(/\.[^.]+$/, "").replace(/[\\/:*?"<>|]/g, "-") || "image";
    const safePrefix = rename.trim().replace(/[\\/:*?"<>|]/g, "-") || "image";
    const outputBase = activeTool === "brand" ? `${safePrefix}-${String(index + 1).padStart(2, "0")}` : `${originalBase}-pixkit-${String(index + 1).padStart(2, "0")}`;
    return {
      blob,
      outputName: `${outputBase}.${ext}`,
      outputWidth: canvas.width,
      outputHeight: canvas.height,
      usedFallback: targetType !== requestedType || (selectedFormat === "original" && !originalCanBeExported),
    };
  }

  async function processAll() {
    if (!items.length || locked) return;
    lockedRef.current = true;
    setBusy(true);
    setProcessedCount(0);
    let successCount = 0;
    let failureCount = 0;
    let fallbackCount = 0;
    let keptOriginalCount = 0;
    for (let index = 0; index < items.length; index++) {
      const item = items[index];
      setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, status: "working", message: undefined } : entry));
      try {
        const { blob, outputName, outputWidth, outputHeight, usedFallback } = await transform(item, index);
        // 压缩工具的输出若不小于原图（如 PNG 无损重编码可能显著增大），保留原文件更符合用户预期
        const notSmaller = activeTool === "compress" && blob.size >= item.file.size;
        const finalBlob = notSmaller ? item.file : blob;
        const finalName = notSmaller ? item.file.name : outputName;
        if (notSmaller) keptOriginalCount++;
        setItems((current) => current.map((entry) => {
          if (entry.id !== item.id) return entry;
          if (entry.resultUrl) URL.revokeObjectURL(entry.resultUrl);
          return { ...entry, status: "done", result: finalBlob, resultUrl: URL.createObjectURL(finalBlob), outputName: finalName, outputWidth, outputHeight };
        }));
        successCount++;
        if (usedFallback) fallbackCount++;
      } catch (error) {
        setItems((current) => current.map((entry) => entry.id === item.id ? {
          ...entry,
          status: "error",
          message: error instanceof Error ? error.message : L("处理失败", "Processing failed"),
        } : entry));
        failureCount++;
      }
      setProcessedCount(index + 1);
      await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    setBusy(false);
    lockedRef.current = false;
    // 处理完成后把「下载」按钮滚入视野，避免下载按钮落在第二屏
    if (successCount) {
      setCelebrate(true);
      if (celebrateTimer.current) window.clearTimeout(celebrateTimer.current);
      celebrateTimer.current = window.setTimeout(() => setCelebrate(false), 5000);
      requestAnimationFrame(() => {
        setTimeout(() => {
          scrollPanelIntoView();
        }, 80);
      });
    }
    setNotice({
      tone: failureCount ? "warning" : "success",
      text: failureCount
        ? L(`已完成 ${successCount} 张，${failureCount} 张处理失败。请查看图片卡片中的原因。`, `Finished ${successCount}; ${failureCount} failed. Check the image cards for reasons.`)
        : keptOriginalCount
          ? L(`${successCount} 张图片已完成；其中 ${keptOriginalCount} 张压缩后未变小（多为 PNG 无损格式），已保留原文件。需要更小体积建议选择 WebP 输出。`, `${successCount} done; ${keptOriginalCount} didn't shrink (mostly lossless PNG) and kept their original files. Choose WebP output for smaller files.`)
          : fallbackCount
            ? L(`${successCount} 张图片已完成；其中 ${fallbackCount} 张因原格式仅支持导入或当前浏览器不能编码，已自动输出为兼容格式。`, `${successCount} done; ${fallbackCount} fell back to a compatible format (the original was import-only or unsupported for encoding here).`)
            : L(`${successCount} 张图片处理完成，文件已就绪，点击「下载」即可保存。`, `${successCount} image${successCount === 1 ? "" : "s"} processed and ready — click “Download” to save.`),
    });
    if (successCount && typeof document !== "undefined") {
      document.title = L(`✓ ${successCount} 张处理完成 · Pixkit`, `✓ ${successCount} done · Pixkit`);
    }
  }

  function markDownloaded() {
    setCelebrate(false);
    setDownloaded(true);
    setDownloadFlash(true);
    if (downloadFlashTimer.current) window.clearTimeout(downloadFlashTimer.current);
    downloadFlashTimer.current = window.setTimeout(() => setDownloadFlash(false), 3200);
  }

  function downloadOne(item: SourceItem) {
    if (lockedRef.current || !item.resultUrl || !item.outputName) return;
    triggerDownload(item.resultUrl, item.outputName);
    markDownloaded();
  }

  async function downloadZip() {
    if (lockedRef.current || done.length < 2) return;
    lockedRef.current = true;
    setZipBusy(true);
    try {
      const zip = await makeZip(done.map((item) => ({ name: item.outputName!, blob: item.result! })));
      const url = URL.createObjectURL(zip);
      const name = `${activeTool === "brand" ? rename.trim() || "images" : "pixkit-images"}-${new Date().toISOString().slice(0, 10)}.zip`;
      triggerDownload(url, name);
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      markDownloaded();
      setNotice({ tone: "info", text: L(`已将 ${done.length} 张处理结果打包为 ZIP，下载已经开始。`, `Packed ${done.length} results into a ZIP — the download has started.`) });
    } catch {
      setNotice({ tone: "warning", text: L("ZIP 打包没有完成，请稍后重试，或先使用单张下载。", "ZIP packing didn't finish — try again shortly, or download individually.") });
    } finally {
      setZipBusy(false);
      lockedRef.current = false;
    }
  }

  function selectTool(tool: Tool) {
    if (lockedRef.current) {
      setNotice({ tone: "warning", text: zipBusy ? L("正在打包 ZIP，请下载开始后再切换工具。", "Packing the ZIP — switch tools after the download starts.") : L("当前批量任务尚未完成，请处理结束后再切换工具。", "The current batch isn't finished — switch tools after it completes.") });
      return;
    }
    setActiveTool(tool);
    setCustomContent(undefined);
    setShowHomeContent(false);
    const content = tc(tool);
    window.history.replaceState(null, "", `/tools/${content.slug}`);
    document.title = `${content.metaTitle}｜Pixkit`;
  }

  const tools: { id: Tool; icon: string; title: string; description: string; tag: string }[] = [
    { id: "format", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9V6.5A2.5 2.5 0 0 1 6.5 4H17"/><path d="m14 1.5 3 2.5-3 2.5"/><path d="M20 15v2.5A2.5 2.5 0 0 1 17.5 20H7"/><path d="m10 22.5-3-2.5 3-2.5"/></svg>', title: tc("format").title, description: locale === "zh" ? "JPG、PNG、WebP、AVIF 互转" : locale === "ko" ? "JPG·PNG·WebP·AVIF 상호 변환" : "JPG, PNG, WebP, AVIF", tag: locale === "zh" ? "默认" : locale === "ko" ? "기본" : "Default" },
    { id: "compress", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v9"/><path d="m8 9 4 4 4-4"/><path d="M5 17h14"/><path d="M5 21h14"/></svg>', title: tc("compress").title, description: locale === "zh" ? "更小体积，保持清晰" : locale === "ko" ? "용량은 줄이고 선명도 유지" : "Smaller files, same sharpness", tag: locale === "zh" ? "常用" : locale === "ko" ? "자주 사용" : "Popular" },
    { id: "resize", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9V5a2 2 0 0 1 2-2h4"/><path d="M15 3h4a2 2 0 0 1 2 2v4"/><path d="M21 15v4a2 2 0 0 1-2 2h-4"/><path d="M9 21H5a2 2 0 0 1-2-2v-4"/></svg>', title: tc("resize").title, description: locale === "zh" ? "等比例统一图片宽度" : locale === "ko" ? "등비율로 너비 통일" : "Unify width proportionally", tag: locale === "zh" ? "批量" : locale === "ko" ? "일괄" : "Batch" },
    { id: "crop", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2v13a3 3 0 0 0 3 3h13"/><path d="M2 6h13a3 3 0 0 1 3 3v13"/></svg>', title: tc("crop").title, description: locale === "zh" ? "统一比例与图片方向" : locale === "ko" ? "비율·방향 통일" : "Unify ratio and direction", tag: locale === "zh" ? "编辑" : locale === "ko" ? "편집" : "Edit" },
    { id: "brand", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2.5c3.6 4.2 6 7 6 9.8a6 6 0 0 1-12 0c0-2.8 2.4-5.6 6-9.8Z"/><path d="M9.5 13.5h5"/></svg>', title: tc("brand").title, description: locale === "zh" ? "添加水印并整理文件名" : locale === "ko" ? "워터마크 추가·파일명 정리" : "Watermark and rename", tag: locale === "zh" ? "更多" : locale === "ko" ? "더보기" : "More" },
  ];
  const activeContent = customContent || (showHomeContent ? getHomeContent(locale) : tc(activeTool));

  // 与当前工具相关的图文教程（guides 为中文内容，站内所有工具页/首页通用入口）
  const toolGuides = showHomeContent
    ? []
    : GUIDES.filter((g) => g.toolSlug === activeContent.slug);

  // 上传前轮播高亮工具卡片，提示可用的功能；上传后停止
  useEffect(() => {
    if (items.length > 0 || tools.length === 0) return;
    const timer = window.setInterval(() => {
      spotlightRef.current = (spotlightRef.current + 1) % tools.length;
      setSpotlight(spotlightRef.current);
    }, 1600);
    return () => window.clearInterval(timer);
  }, [items.length, tools.length]);

  return (
    <main>
      {!showHomeContent && (
        <nav className="breadcrumb" aria-label={locale === "zh" ? "面包屑导航" : locale === "ko" ? "이동 경로" : "Breadcrumb"}>
          <a href={`/${locale}/`}>{locale === "zh" ? "首页" : locale === "ko" ? "홈" : "Home"}</a><span aria-hidden="true">/</span><span>{activeContent.title}</span>
        </nav>
      )}

      <section className="first-screen" id="workspace">
        <aside className="first-side">
          <div className="side-hero">
            <span className="side-eyebrow">PIXKIT · {activeContent.eyebrow}</span>
            <h1>{activeContent.h1}</h1>
            <p>{activeContent.intro}</p>
          </div>
          <nav className="tool-rail" aria-label={locale === "zh" ? "选择图片工具" : locale === "ko" ? "이미지 도구 선택" : "Choose an image tool"}>
            {tools.map((tool, index) => (
              <a
                className={`tool-card ${activeTool === tool.id ? "active" : ""} ${spotlight >= 0 && spotlight !== index && activeTool !== tool.id ? "spotlight" : ""}`}
                href={`/${locale}/tools/${tc(tool.id).slug}`}
                key={tool.id}
                aria-current={activeTool === tool.id ? "page" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  setSpotlight(-1);
                  spotlightRef.current = -1;
                  selectTool(tool.id);
                }}
              >
                <span className="tool-card-tag">{tool.tag}</span>
                <b dangerouslySetInnerHTML={{ __html: tool.icon }} />
                <strong>{tool.title}</strong>
                <small>{tool.description}</small>
              </a>
            ))}
          </nav>
        </aside>

        <section className="workbench">
        <input ref={inputRef} type="file" accept={acceptedInputTypes} multiple disabled={locked} onChange={onChoose} hidden />
        <input
          ref={(node) => {
            folderInputRef.current = node;
            node?.setAttribute("webkitdirectory", "");
          }}
          type="file"
          accept={acceptedInputTypes}
          multiple
          disabled={locked}
          onChange={onChoose}
          hidden
        />

        {!items.length && (
          <>
            <div className="workbench-top upload-heading">
              <span
                className={`task-icon theme-${activeTool}`}
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: tools.find((tool) => tool.id === activeTool)?.icon ?? "" }}
              />
              <div>
                <h2>{activeContent.title}</h2>
                <p>{activeContent.intro}</p>
              </div>
            </div>

            <div className="upload-gateway">
              <div
                className={`dropzone ${dragging ? "is-dragging" : ""}`}
                role="group"
                tabIndex={locked ? -1 : 0}
                aria-label={L("图片上传区域，按回车选择图片或将文件拖入", "Image upload area: press Enter to choose images or drop files here")}
                aria-disabled={locked}
                onClick={(event) => {
                  if ((event.target as HTMLElement).closest("button")) return;
                  inputRef.current?.click();
                }}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" && event.key !== " ") return;
                  event.preventDefault();
                  inputRef.current?.click();
                }}
                onDrop={(event) => {
                  setDragging(false);
                  onDrop(event);
                }}
                onDragEnter={(event) => {
                  event.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false);
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "copy";
                }}
              >
                <span className="drag-illustration" aria-hidden="true"><i /><i /><b>↓</b></span>
                <div className="upload-message">
                  <strong>{locale === "zh" ? "将图片拖到这里" : locale === "ko" ? "이미지를 여기에 끌어다 놓으세요" : "Drop images here"}</strong>
                  <small>{locale === "zh" ? "支持批量选择，图片不会上传到服务器" : locale === "ko" ? "여러 장 선택 가능, 이미지는 서버로 업로드되지 않습니다" : "Batch selection supported — nothing is uploaded"}</small>
                  <button className="upload-primary" type="button" disabled={locked} onClick={() => inputRef.current?.click()}>{locale === "zh" ? "选择图片" : locale === "ko" ? "이미지 선택" : "Choose images"}</button>
                  <div className="upload-options">
                    <button type="button" disabled={locked} onClick={() => folderInputRef.current?.click()}><span>▤</span>{locale === "zh" ? "选择文件夹" : locale === "ko" ? "폴더 선택" : "Choose folder"}</button>
                    <button type="button" disabled={locked} onClick={() => window.focus()}><span>⎘</span>{locale === "zh" ? "粘贴图片（Ctrl+V）" : locale === "ko" ? "이미지 붙여넣기 (Ctrl+V)" : "Paste images (Ctrl+V)"}</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {notice && (
          <div className={`upload-notice ${notice.tone}`} role="status">
            <span>{notice.text}</span>
            {notice.tone === "success" && done.length > 0 && (
              <button
                type="button"
                className="notice-download"
                onClick={() => done.length > 1 ? downloadZip() : done[0] && downloadOne(done[0])}
              >
                {done.length > 1 ? L("打包下载 ZIP ↓", "Download ZIP ↓") : L("下载结果 ↓", "Download result ↓")}
              </button>
            )}
            <button type="button" onClick={() => { setNotice(null); document.title = isZh ? "Pixkit 批量图片压缩转换 - 免费在线，本地处理不上传" : "Pixkit Batch Image Tools — Free Online, Local Processing"; }} aria-label={L("关闭提示", "Dismiss")}>×</button>
          </div>
        )}

        {!items.length && (
          <div className="upload-assurance" aria-label={L("上传说明", "Upload notes")}>
            <span>{L("支持批量选择", "Batch selection supported")}</span>
            <span>{L("图片不上传服务器", "Images never leave your device")}</span>
            <span>{L("主要格式 JPG · PNG · WebP · AVIF", "Main formats: JPG · PNG · WebP · AVIF")}</span>
            <span>{L("可导入 BMP · ICO · SVG", "Import BMP · ICO · SVG")}</span>
          </div>
        )}

        {items.length > 0 && (
          <>
            <div className="workspace-toolbar">
              <button type="button" className="workspace-back" disabled={locked} onClick={clearItems} aria-label={locale === "zh" ? "返回上传图片" : locale === "ko" ? "이미지 업로드로 돌아가기" : "Back to upload"}>←</button>
              <div>
                <strong>{activeContent.title}</strong>
                <small>{locale === "zh" ? `${items.length} 张图片` : locale === "ko" ? `이미지 ${items.length}장` : `${items.length} image${items.length === 1 ? "" : "s"}`} · {prettyBytes(totalSize)}</small>
              </div>
              <div className="workspace-toolbar-actions">
                <button type="button" disabled={locked} onClick={() => folderInputRef.current?.click()}>{locale === "zh" ? "选择文件夹" : locale === "ko" ? "폴더 선택" : "Choose folder"}</button>
                <button type="button" className="workspace-add" disabled={locked} onClick={() => inputRef.current?.click()}><span>＋</span>{locale === "zh" ? "继续添加" : locale === "ko" ? "더 추가" : "Add more"}</button>
              </div>
            </div>
            {celebrate && !busy && (
              <div className="done-celebration" role="status">
                <span className="done-check" aria-hidden="true"><i /></span>
                <div className="done-copy">
                  <strong>{L("全部处理完成！", "All done!")}</strong>
                  <small>{L(`${done.length} 张图片已就绪，可以下载了`, `${done.length} image${done.length === 1 ? "" : "s"} ready to download`)}</small>
                </div>
                <button type="button" className="done-close" onClick={() => setCelebrate(false)} aria-label={L("关闭完成提示", "Dismiss")}>×</button>
              </div>
            )}
            <div className={`processing-layout tool-${activeTool}`}>
              <div className="media-column">
                <div className="queue-head">
                  <div><strong>{L(`${items.length} 张图片`, `${items.length} image${items.length === 1 ? "" : "s"}`)}</strong><span>{L("共", "Total")} {prettyBytes(totalSize)}</span></div>
                  <div className="status-key" aria-live="polite"><i className={`ready-dot ${busy ? "working" : done.length ? "complete" : ""}`} />{busy ? L(`正在处理 ${Math.min(processedCount + 1, items.length)}/${items.length}`, `Processing ${Math.min(processedCount + 1, items.length)}/${items.length}`) : done.length ? L(`${done.length} 张已完成`, `${done.length} done`) : L("准备就绪", "Ready")}</div>
                </div>
                {activeTool === "crop" && activeItem ? (
                  <div className="crop-workspace">
                    <div className="crop-command-bar" aria-label={L("当前图片操作", "Current image actions")}>
                      <button type="button" disabled={locked || activeIndex <= 0} onClick={() => moveCropItem(-1)} aria-label={L("上一张图片", "Previous image")}>←</button>
                      <button type="button" disabled={locked || activeIndex >= items.length - 1} onClick={() => moveCropItem(1)} aria-label={L("下一张图片", "Next image")}>→</button>
                      <span>{activeIndex + 1} / {items.length}</span>
                      <button type="button" className="danger" disabled={locked} onClick={() => removeItem(activeItem.id)} aria-label={L("删除当前图片", "Remove current image")}>🗑</button>
                      <button type="button" className="add" disabled={locked} onClick={() => inputRef.current?.click()} aria-label={L("继续添加图片", "Add more images")}>＋</button>
                    </div>
                    <div className="crop-canvas-layout">
                      <div className="crop-thumb-rail" aria-label={L("图片列表", "Image list")}>
                         {items.map((item, index) => (
                           <button
                             type="button"
                             key={item.id}
                             className={item.id === activeItem.id ? "active" : ""}
                             onClick={() => selectCropItem(item.id)}
                             aria-label={L(`编辑第 ${index + 1} 张：${item.file.name}`, `Edit image ${index + 1}: ${item.file.name}`)}
                           >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.resultUrl || item.url} alt="" />
                            <span>{index + 1}</span>
                          </button>
                        ))}
                      </div>
                      <article className="crop-stage">
                        <div
                          className="crop-stage-image"
                          onPointerDown={setCropFocusFromPreview}
                          aria-label={L("裁剪预览：点击画面可选择需要保留的位置", "Crop preview: click the image to pick the area to keep")}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={activeItem.resultUrl || activeItem.url}
                            alt={activeItem.file.name}
                            style={!activeItem.resultUrl ? {
                              transform: `rotate(${rotation}deg) scale(${(rotation === 90 || rotation === 270 ? 0.82 : 1) * (flipHorizontal ? -1 : 1)}, ${(rotation === 90 || rotation === 270 ? 0.82 : 1) * (flipVertical ? -1 : 1)})`,
                            } : undefined}
                          />
                          {crop !== "none" && !activeItem.resultUrl && (
                            <span
                              className="crop-preview-frame"
                              data-ratio={crop}
                              data-focus={cropFocus}
                              style={crop === "custom" ? { aspectRatio: `${Math.max(1, cropWidth)} / ${Math.max(1, cropHeight)}` } : undefined}
                              aria-hidden="true"
                            />
                          )}
                          {crop !== "none" && !activeItem.resultUrl && <span className="crop-stage-tip">{L("点击画面，选择需要保留的位置", "Click the image to choose the area to keep")}</span>}
                        </div>
                        <footer>
                          <div>
                            <strong>{activeItem.outputName || activeItem.file.name}</strong>
                            <span>{activeItem.width} × {activeItem.height} → {outputDimensions(activeItem).width} × {outputDimensions(activeItem).height}</span>
                          </div>
                          {activeItem.status === "done" && <button type="button" onClick={() => downloadOne(activeItem)}>{L("下载当前图片 ↓", "Download this image ↓")}</button>}
                        </footer>
                      </article>
                    </div>
                  </div>
                ) : (
                <div className="image-grid">
                  {items.map((item) => {
                    const predicted = outputDimensions(item);
                    const displayWidth = item.outputWidth || item.width;
                    const displayHeight = item.outputHeight || item.height;
                    const willResize = !item.outputWidth && (predicted.width !== item.width || predicted.height !== item.height);
                    return (
                      <article className="image-card" key={item.id}>
                        <div className={`thumb-wrap ${activeTool === "crop" && !item.resultUrl ? "is-live-preview" : ""}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.resultUrl || item.url}
                            alt={item.file.name}
                            style={activeTool === "crop" && !item.resultUrl ? {
                              transform: `rotate(${rotation}deg) scale(${(rotation === 90 || rotation === 270 ? 0.78 : 1) * (flipHorizontal ? -1 : 1)}, ${(rotation === 90 || rotation === 270 ? 0.78 : 1) * (flipVertical ? -1 : 1)})`,
                            } : undefined}
                          />
                          {activeTool === "crop" && crop !== "none" && !item.resultUrl && <span className="crop-preview-frame" data-ratio={crop} data-focus={cropFocus} aria-hidden="true" />}
                          {activeTool === "brand" && watermarkImageUrl && !item.resultUrl && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              className="watermark-image-preview"
                              src={watermarkImageUrl}
                              alt=""
                              aria-hidden="true"
                              style={{ width: `${watermarkScale}%`, opacity: watermarkOpacity / 100 }}
                            />
                          )}
                          {activeTool === "brand" && watermark.trim() && !item.resultUrl && <span className="watermark-preview">{watermark.trim()}</span>}
                          <button disabled={locked} onClick={() => removeItem(item.id)} aria-label={L(`删除 ${item.file.name}`, `Remove ${item.file.name}`)}>×</button>
                          <span className={`card-status ${item.status}`}>
                            {item.status === "ready" && L("待处理", "Queued")}
                            {item.status === "working" && L("处理中", "Processing")}
                            {item.status === "done" && L("已完成", "Done")}
                            {item.status === "error" && L("失败", "Failed")}
                          </span>
                        </div>
                        <div className="card-meta">
                          <strong title={item.outputName || item.file.name}>{item.outputName || item.file.name}</strong>
                          <span>{displayWidth} × {displayHeight}{willResize ? ` → ${predicted.width} × ${predicted.height}` : ""} · {prettyBytes(item.result?.size || item.file.size)}</span>
                          {item.message && <small className="error-message">{item.message}</small>}
                          {item.status === "done" && <button className="text-button" disabled={locked} onClick={() => downloadOne(item)}>{L("单张下载 ↓", "Download ↓")}</button>}
                        </div>
                      </article>
                    );
                  })}
                </div>
                )}
              </div>

              <div className={`editor-shell theme-${activeTool}`}>
                <div className="editor-panel" key={activeTool}>
                  <div className="editor-panel-head">
                    <div><span className="step">02</span><div><h2>{tools.find((tool) => tool.id === activeTool)?.title}</h2><p>{tools.find((tool) => tool.id === activeTool)?.description}</p></div></div>
                    <span>{activeTool === "crop" ? L(`正在编辑 ${Math.max(1, activeIndex + 1)}/${items.length}`, `Editing ${Math.max(1, activeIndex + 1)}/${items.length}`) : L("应用到全部图片", "Apply to all images")}</span>
                  </div>

                <fieldset className="settings-fieldset" disabled={locked}>
                {activeTool === "format" && <section className="focused-setting">
            <div className="setting-title"><b>↻</b><div><strong>{L("选择输出格式", "Choose the output format")}</strong><span>{L("透明图片建议选择 PNG 或 WebP", "For transparency, pick PNG or WebP")}</span></div></div>
            <label>{L("输出格式", "Output format")}
              <select value={format} onChange={(e) => {
                const nextFormat = e.target.value as Format;
                setFormat(nextFormat);
                if (nextFormat === "image/jpeg") setNotice({ tone: "warning", text: L("JPG 不支持透明背景，透明区域将在导出时填充为白色。", "JPG has no transparency — transparent areas will be filled with white on export.") });
              }}>
                <option value="original">{L("保持原格式", "Keep original")}</option>
                <option value="image/jpeg">JPG</option>
                <option value="image/png">{L("PNG（保留透明背景）", "PNG (keeps transparency)")}</option>
                <option value="image/webp" disabled={encodingSupport?.webp === false}>WebP{encodingSupport?.webp === false ? L("（当前浏览器不能导出）", " (not supported by this browser)") : ""}</option>
                <option value="image/avif" disabled={encodingSupport?.avif === false}>AVIF{encodingSupport?.avif === false ? L("（当前浏览器不能导出）", " (not supported by this browser)") : ""}</option>
              </select>
            </label>
            <div className="format-hints"><span>JPG<small>{L("照片兼容性最好", "Best photo compatibility")}</small></span><span>PNG<small>{L("保留透明背景", "Keeps transparency")}</small></span><span>WebP<small>{encodingSupport?.webp === false ? L("当前浏览器不支持", "Not supported here") : L("体积与质量平衡", "Size/quality balance")}</small></span><span>AVIF<small>{encodingSupport?.avif === false ? L("当前浏览器不支持", "Not supported here") : L("新一代高压缩", "Next-gen compression")}</small></span></div>
          </section>}

                {activeTool === "compress" && <section className="focused-setting">
            <div className="setting-title"><b>⌁</b><div><strong>{L("控制压缩强度", "Compression strength")}</strong><span>{L("数值越高，细节保留越多", "Higher values keep more detail")}</span></div></div>
            <label className="compress-format">{L("压缩后格式", "Output format")}
              <select value={compressFormat} onChange={(e) => {
                const nextFormat = e.target.value as Format;
                setCompressFormat(nextFormat);
                if (nextFormat === "image/jpeg") setNotice({ tone: "warning", text: L("JPG 不支持透明背景，透明区域将在压缩导出时填充为白色。", "JPG has no transparency — transparent areas will be filled with white on export.") });
              }}>
                <option value="original">{L("保持原格式", "Keep original")}</option>
                <option value="image/jpeg">{L("JPG（照片兼容）", "JPG (photo-friendly)")}</option>
                <option value="image/png">{L("PNG（保留透明）", "PNG (keeps transparency)")}</option>
                <option value="image/webp" disabled={encodingSupport?.webp === false}>{L("WebP（推荐）", "WebP (recommended)")}{encodingSupport?.webp === false ? L("（当前浏览器不能导出）", " (not supported here)") : ""}</option>
                <option value="image/avif" disabled={encodingSupport?.avif === false}>{L("AVIF（更小体积）", "AVIF (smallest)")}{encodingSupport?.avif === false ? L("（当前浏览器不能导出）", " (not supported here)") : ""}</option>
              </select>
            </label>
            <label className="range-label"><span>{L("图片质量", "Quality")} <output>{quality}%</output></span>
              <input type="range" min="20" max="100" value={quality} onChange={(e) => setQuality(Number(e.target.value))} />
            </label>
            <div className="quality-scale"><span>{L("文件更小", "Smaller files")}</span><span>{L("推荐 75–85%", "Recommended 75–85%")}</span><span>{L("画质更高", "Higher quality")}</span></div>
            {compressFormat === "original" && items.some((item) => item.file.type === "image/png") && <p className="compatibility-note">{L("PNG 使用无损编码，保持原格式时质量滑杆对体积影响有限；需要明显减小文件时建议选择 WebP。", "PNG is lossless, so the quality slider barely changes file size when keeping the original format — pick WebP for a real reduction.")}</p>}
          </section>}

                {activeTool === "resize" && <section className="focused-setting">
            <div className="setting-title"><b>↔</b><div><strong>{L("调整尺寸", "Resize")}</strong><span>{L("等比例缩小，不放大图片", "Proportional downscale only — never upscales")}</span></div></div>
            <label className="switch-row"><span>{L("限制最大宽度", "Limit max width")}</span><input type="checkbox" checked={resize} onChange={(e) => setResize(e.target.checked)} /></label>
            <label>{L("最大宽度（像素）", "Max width (px)")}
              <input type="number" min="64" max="12000" value={width} disabled={!resize} onChange={(e) => setWidth(Number(e.target.value))} />
            </label>
            <div className="preset-row">{[800, 1200, 1600, 1920].map((value) => <button key={value} onClick={() => { setResize(true); setWidth(value); }}>{value}px</button>)}</div>
          </section>}

                {activeTool === "crop" && <section className="focused-setting">
            <div className="setting-title"><b>⌗</b><div><strong>{L("裁剪图片", "Crop")}</strong><span>{L("先选比例，再设置尺寸和格式", "Pick a ratio first, then size and format")}</span></div></div>
            <div className="crop-ratio-presets" aria-label={L("常用裁剪比例", "Common crop ratios")}>
              {([
                ["none", L("自由", "Free")], ["16:9", "16:9"], ["9:16", "9:16"],
                ["4:3", "4:3"], ["3:4", "3:4"], ["1:1", "1:1"], ["custom", L("自定义", "Custom")],
              ] as [CropRatio, string][]).map(([ratio, label]) => (
                <button type="button" key={ratio} className={crop === ratio ? "active" : ""} onClick={() => setCrop(ratio)}>{label}</button>
              ))}
            </div>
            <div className="crop-size-panel">
              <div className="crop-size-heading"><strong>{L("输出尺寸", "Output size")}</strong><span>{L("像素", "px")}</span></div>
              <div className="crop-size-inputs">
                <label>{L("宽度", "Width")}<input type="number" min="1" max="20000" value={cropWidth} onFocus={() => setCrop("custom")} onChange={(e) => { setCrop("custom"); setCropWidth(Number(e.target.value)); }} /></label>
                <span>×</span>
                <label>{L("高度", "Height")}<input type="number" min="1" max="20000" value={cropHeight} onFocus={() => setCrop("custom")} onChange={(e) => { setCrop("custom"); setCropHeight(Number(e.target.value)); }} /></label>
              </div>
            </div>
            <div className="crop-focus-setting">
              <span>{L("裁剪区域位置", "Crop focus position")}</span>
              <small>{L("直接点击左侧画面，或使用九宫格精确选择", "Click the image directly, or use the nine-point grid")}</small>
              <div className="crop-focus-grid" aria-label={L("裁剪区域位置", "Crop focus position")}>
                {([
                  ["top-left", "↖", L("左上", "Top left")], ["top", "↑", L("上方", "Top")], ["top-right", "↗", L("右上", "Top right")],
                  ["left", "←", L("左侧", "Left")], ["center", "●", L("居中", "Center")], ["right", "→", L("右侧", "Right")],
                  ["bottom-left", "↙", L("左下", "Bottom left")], ["bottom", "↓", L("下方", "Bottom")], ["bottom-right", "↘", L("右下", "Bottom right")],
                ] as [CropFocus, string, string][]).map(([focus, icon, label]) => (
                  <button
                    type="button"
                    key={focus}
                    className={cropFocus === focus ? "active" : ""}
                    disabled={crop === "none"}
                    onClick={() => setCropFocus(focus)}
                    aria-label={L(`裁剪位置：${label}`, `Crop focus: ${label}`)}
                    title={label}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>
            <div className="crop-control-block">
              <span>{L("旋转图片", "Rotate")}</span>
              <div className="rotation-group" aria-label={L("旋转角度", "Rotation angle")}>
                {[0, 90, 180, 270].map((angle) => <button key={angle} className={rotation === angle ? "active" : ""} onClick={() => setRotation(angle)}>{angle}°</button>)}
              </div>
            </div>
            <div className="crop-control-block">
              <span>{L("翻转图片", "Flip")}</span>
              <div className="flip-group" aria-label={L("翻转图片", "Flip image")}>
                <button type="button" className={flipHorizontal ? "active" : ""} onClick={() => setFlipHorizontal((value) => !value)}>↔ {L("水平翻转", "Flip horizontal")}</button>
                <button type="button" className={flipVertical ? "active" : ""} onClick={() => setFlipVertical((value) => !value)}>↕ {L("垂直翻转", "Flip vertical")}</button>
              </div>
            </div>
            <label>{L("保存格式", "Output format")}
              <select value={cropFormat} onChange={(e) => setCropFormat(e.target.value as Format)}>
                <option value="original">{L("保持原格式", "Keep original")}</option>
                <option value="image/jpeg">JPG</option>
                <option value="image/png">{L("PNG（保留透明）", "PNG (keeps transparency)")}</option>
                <option value="image/webp" disabled={encodingSupport?.webp === false}>WebP</option>
                <option value="image/avif" disabled={encodingSupport?.avif === false}>AVIF</option>
              </select>
            </label>
            <div className="crop-apply-actions">
              <button type="button" className="apply-current" onClick={saveCurrentCropSettings}>✓ {L("应用到当前图片", "Apply to this image")}</button>
              <button type="button" className="apply-all" onClick={applyCropSettingsToAll}>✓✓ {L("应用到所有图片", "Apply to all images")}</button>
            </div>
          </section>}

                {activeTool === "brand" && <section className="focused-setting">
            <div className="setting-title"><b>A</b><div><strong>{L("命名与水印", "Rename & watermark")}</strong><span>{L("整理输出文件", "Tidy up the output files")}</span></div></div>
            <label>{L("文件名前缀", "Filename prefix")}<input type="text" value={rename} maxLength={40} onChange={(e) => setRename(e.target.value)} placeholder={L("例如：product", "e.g. product")} /></label>
            <label>{L("右下角文字水印", "Bottom-right text watermark")}<input type="text" value={watermark} maxLength={60} onChange={(e) => setWatermark(e.target.value)} placeholder={L("可选，例如：© 品牌名", "Optional, e.g. © YourBrand")} /></label>
            <div className="watermark-upload">
              <span>{L("右上角图片水印", "Top-right image watermark")}</span>
              <input ref={watermarkInputRef} type="file" accept={acceptedInputTypes} onChange={onWatermarkImageChoose} hidden />
              <button type="button" className="button ghost" onClick={() => watermarkInputRef.current?.click()}>
                {watermarkImage ? L("更换水印图片", "Replace watermark image") : L("选择水印图片", "Choose watermark image")}
              </button>
              {watermarkImage && (
                <div className="watermark-file">
                  <span title={watermarkImage.name}>{watermarkImage.name}</span>
                  <button type="button" onClick={clearWatermarkImage} aria-label={L("移除图片水印", "Remove watermark image")}>{L("移除", "Remove")}</button>
                </div>
              )}
            </div>
            <label className="range-label"><span>{L("图片水印大小", "Watermark size")} <output>{watermarkScale}%</output></span>
              <input type="range" min="8" max="45" value={watermarkScale} disabled={!watermarkImage} onChange={(e) => setWatermarkScale(Number(e.target.value))} />
            </label>
            <label className="range-label"><span>{L("图片水印透明度", "Watermark opacity")} <output>{watermarkOpacity}%</output></span>
              <input type="range" min="15" max="100" value={watermarkOpacity} disabled={!watermarkImage} onChange={(e) => setWatermarkOpacity(Number(e.target.value))} />
            </label>
          </section>}
                  {estimate && (
                    <aside className="result-estimate" aria-live="polite">
                      <span>{estimate.showSize ? L("预计输出", "Estimated output") : L("即时预览", "Live preview")}</span>
                      <strong>{estimate.showSize ? L(`${prettyBytes(totalSize)} → 约 ${prettyBytes(estimate.bytes)}`, `${prettyBytes(totalSize)} → ~${prettyBytes(estimate.bytes)}`) : estimate.detail}</strong>
                      <small>{estimate.showSize ? L(`${estimate.detail} · 仅供处理前参考，实际体积以导出结果为准`, `${estimate.detail} · pre-processing estimate; actual size follows the export`) : L("当前效果仅显示在缩略图中，处理后生成最终文件", "The current effect shows in thumbnails only; final files are produced after processing")}</small>
                    </aside>
                  )}
                </fieldset>
                </div>
                <div className="editor-action-panel" aria-live="polite">
                  <div className="editor-action-status">
                    <strong>{busy ? L(`正在处理 ${processedCount}/${items.length} 张`, `Processing ${processedCount}/${items.length}`) : zipBusy ? L(`正在打包 ${done.length} 张图片`, `Packing ${done.length} images`) : done.length ? L(`${done.length} 张已处理完成`, `${done.length} image${done.length === 1 ? "" : "s"} done`) : L(`准备处理 ${items.length} 张图片`, `Ready to process ${items.length} image${items.length === 1 ? "" : "s"}`)}</strong>
                    <small>{done.length && !busy ? `${prettyBytes(totalSize)} → ${prettyBytes(resultSize)}` : L("设置完成后开始处理", "Adjust the settings, then start")}</small>
                  </div>
                  {busy && <div className="action-progress" role="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={processedCount}><i style={{ width: `${items.length ? processedCount / items.length * 100 : 0}%` }} /></div>}
                  <button className={`button primary editor-start${items.length > 0 && !busy && !done.length ? " attention" : ""}`} disabled={locked} onClick={processAll}>{busy ? L("正在处理…", "Processing…") : L("开始处理 →", "Start →")}</button>
                  {done.length > 0 && !busy && downloadFlash && (
                    <div className="done-guide done-guide--ok" role="status">
                      <b>✓</b>
                      <span>{L("已开始下载，文件保存在浏览器的下载目录", "Download started — files are in your browser's download folder")}</span>
                    </div>
                  )}
                  {done.length > 0 && !busy && !downloaded && (
                    <div className="done-guide" role="status">
                      <b>{L("下一步", "Next")}</b>
                      <span>{done.length > 1 ? L(`点击下方「下载全部 ZIP ↓」打包保存 ${done.length} 张图片`, `Click “Download all as ZIP ↓” below to save ${done.length} images`) : L("点击下方「下载结果 ↓」保存图片", "Click “Download result ↓” below to save the image")}</span>
                    </div>
                  )}
                  <button
                    className={`button secondary editor-download${done.length && !busy && notice?.tone === "success" ? " attention" : ""}`}
                    disabled={locked || !done.length}
                    onClick={() => done.length > 1 ? downloadZip() : done[0] && downloadOne(done[0])}
                  >
                    {zipBusy ? L("正在生成 ZIP…", "Building ZIP…") : done.length > 1 ? L("下载全部 ZIP ↓", "Download all as ZIP ↓") : L("下载结果 ↓", "Download result ↓")}
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
      </section>

      <section className="tool-shot" aria-label={L("批量处理界面预览", "Batch workspace preview")}><div className="tool-shot-inner"><img src="/batch-interface.webp" alt={L("批量处理界面：五张图片同时导入，显示各自的尺寸与体积，以及压缩后的总体积", "Batch workspace: five images imported at once, each showing its dimensions and size, with the total after compression")} width="2368" height="1568" loading="lazy" decoding="async" /><p>{L("一次导入多张图片，每张的尺寸和体积都能看到，压缩前后对比一目了然。", "Import many images at once — every size and dimension is visible, with before/after compression at a glance.")}</p></div></section>

      <section className="brand-story" aria-label={L("Pixkit 本地图片处理", "Pixkit local image processing")}>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/og.png" alt={L("Pixkit 批量图片本地处理流程", "Pixkit local batch image workflow")} />
        </div>
        <article>
          <span>LOCAL-FIRST IMAGE WORKSPACE</span>
          <h2>{L("图片留在设备里，", "Images stay on your device,")}<br />{L("处理速度留给你。", "speed stays with you.")}</h2>
          <p>{L("转换、压缩、调整尺寸与裁剪都在当前浏览器中完成。无需等待上传，也不会改变原始图片。", "Convert, compress, resize and crop — all inside your current browser. No upload waits, and originals are never modified.")}</p>
          <ul><li>{L("批量处理", "Batch processing")}</li><li>{L("原图不修改", "Originals untouched")}</li><li>{L("结果打包下载", "ZIP download")}</li></ul>
        </article>
      </section>

      <section className="features" id="features">
        <div><span>100%</span><strong>{L("本地处理", "Local processing")}</strong><p>{L("图片只存在于你的设备，不经过服务器。", "Images live only on your device — nothing passes through a server.")}</p></div>
        <div><span>{L("5项", "5 tools")}</span><strong>{L("核心工具", "Core tools")}</strong><p>{L("每次专注一个处理任务，参数和结果不会互相混用。", "One focused task at a time — settings and results never mix.")}</p></div>
        <div><span>∞</span><strong>{L("不限次数", "Unlimited runs")}</strong><p>{L("无需注册，打开网页就能使用。", "No sign-up — open the page and start working.")}</p></div>
      </section>
      <section className="home-guide" aria-labelledby="how-pixkit-works">
        <div className="guide-heading">
          <span>HOW IT WORKS</span>
          <h2 id="how-pixkit-works">{L("三步完成批量图片处理", "Batch-process images in three steps")}</h2>
          <p>{L("所有步骤都在当前浏览器完成，原图不会被修改。", "Every step runs in your current browser; originals are never modified.")}</p>
        </div>
        <div className="guide-grid">
          {activeContent.steps.map((item, index) => (
            <article key={item.title}><b>{String(index + 1).padStart(2, "0")}</b><h3>{item.title}</h3><p>{item.text}</p></article>
          ))}
        </div>
        <div className="format-strip">
          <strong>{L("主要输出格式", "Main output formats")}</strong><span>JPG</span><span>PNG</span><span>WebP</span><span>AVIF</span>
          <small>{L("另可导入 BMP、ICO、SVG 并转换", "BMP, ICO and SVG can also be imported and converted")}</small>
        </div>
      </section>
      <section className="seo-content" aria-labelledby="about-pixkit">
        <div className="seo-lead">
          <span>{isZh ? `${activeContent.title}指南` : `${activeContent.title} guide`}</span>
          <h2 id="about-pixkit">{activeContent.aboutTitle}</h2>
          <p>{activeContent.aboutText}</p>
        </div>
        <div className="seo-grid">
          {activeContent.facts.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
        <div className="faq">
          <h2>{locale === "zh" ? "常见问题" : locale === "ko" ? "자주 묻는 질문" : "FAQ"}</h2>
          {activeContent.faq.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
        </div>
        <nav className="related-tools" aria-label={locale === "zh" ? "相关图片工具" : locale === "ko" ? "관련 이미지 도구" : "Related image tools"}>
          <div><span>{locale === "zh" ? "相关工具" : locale === "ko" ? "관련 도구" : "Related tools"}</span><h2>{locale === "zh" ? "继续处理这些图片" : locale === "ko" ? "이어서 이런 처리를 해보세요" : "Keep going with these"}</h2></div>
          <div>
            {activeContent.related.map((id) => (
              <a href={`/${locale}/tools/${tc(id).slug}`} key={id}>
                <strong>{tc(id).title}</strong><small>{tc(id).intro}</small><span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </nav>
        <nav className="task-pages" aria-label={locale === "zh" ? "常用图片处理任务" : locale === "ko" ? "자주 쓰는 이미지 작업" : "Common image tasks"}>
          <div><span>{locale === "zh" ? "常用任务" : locale === "ko" ? "자주 쓰는 작업" : "Common tasks"}</span><h2>{locale === "zh" ? "直接完成具体图片任务" : locale === "ko" ? "원하는 작업을 바로 시작하세요" : "Jump straight to a task"}</h2></div>
          <div>
            {getTaskPages(locale).filter((page) => page.tool === activeTool).slice(0, 8).map((page) => (
              <a href={`/${locale}/tools/${page.slug}`} key={page.slug}>{page.content.title}<span aria-hidden="true">→</span></a>
            ))}
          </div>
        </nav>
        {toolGuides.length > 0 && (
          <nav className="task-pages" aria-label={locale === "zh" ? "图片处理教程" : locale === "ko" ? "이미지 가이드" : "Image guides"}>
            <div><span>{locale === "zh" ? "教程" : locale === "ko" ? "가이드" : "Guides"}</span><h2>{locale === "zh" ? "图文教程：怎么做" : locale === "ko" ? "단계별 가이드" : "How-to guides"}</h2></div>
            <div>
              {toolGuides.map((g) => (
                <a href={`/${locale}/guides/${g.slug}/`} key={g.slug}>{guideCopy(g, locale).title}<span aria-hidden="true">→</span></a>
              ))}
            </div>
          </nav>
        )}
      </section>
      <footer>
        <span>Pixkit · <a href="https://md.aixuno.com">{L("AIXUNO 旗下图片工具", "AIXUNO image toolkit")}</a></span>
        <nav aria-label="Aixuno">
          <a href="https://md.aixuno.com/">{L("Markdown 转换", "Markdown")}</a>
          <a href="https://compress.aixuno.com/">{L("文件压缩", "File Compress")}</a>
          <a href="https://pdf.aixuno.com/">{L("PDF 工具", "PDF Tools")}</a>
          <a href="https://bg.aixuno.com/">{L("AI 抠图", "AI Cutout")}</a>
          <a href="https://scan.aixuno.com/">{L("文档扫描", "Document Scan")}</a>
          <a href="https://aixuno.com/">{L("证件照制作", "ID Photo")}</a>
          <a href="https://restore.aixuno.com/">{L("老照片修复", "Photo Restore")}</a>
          <a href="https://watermark.aixuno.com/">{L("视频去水印", "Watermark Remover")}</a>
          <a href="https://devtools.aixuno.com/">{L("效率工具箱", "Devtools")}</a>
        </nav>
        <nav aria-label={L("站点信息", "Site")}><a href={`/${locale}/about`}>{L("关于", "About")}</a><a href={`/${locale}/contact`}>{L("联系", "Contact")}</a><a href={`/guides/`}>{locale === "zh" ? "教程" : locale === "ko" ? "가이드" : "Guides"}</a><a href={`/${locale}/privacy`}>{L("隐私", "Privacy")}</a><a href={`/${locale}/terms`}>{L("条款", "Terms")}</a><a href={`/${locale}/disclaimer`}>{L("免责声明", "Disclaimer")}</a><a href={`/${locale}/changelog`}>{L("更新记录", "Changelog")}</a></nav>
        <span>{L("隐私优先 · 浏览器本地处理", "Privacy first · processed locally in your browser")}</span>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: "Pixkit",
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Any",
              browserRequirements: "Requires a modern browser with Canvas support",
              offers: { "@type": "Offer", price: "0", priceCurrency: locale === "zh" ? "CNY" : "USD" },
              publisher: { "@id": "https://md.aixuno.com/#organization" },
              url: absoluteUrl(showHomeContent ? `/${locale}/` : `/${locale}/tools/${activeContent.slug}`),
              description: activeContent.description,
              featureList: locale === "zh"
                ? ["JPG PNG WebP AVIF 格式转换", "导入 BMP ICO SVG", "批量压缩", "批量调整尺寸", "裁剪、旋转与翻转", "添加文字与图片水印", "批量重命名", "ZIP 下载"]
                : locale === "ko"
                  ? ["JPG PNG WebP AVIF 형식 변환", "BMP ICO SVG 가져오기", "일괄 압축", "크기 일괄 조정", "자르기·회전·반전", "텍스트·이미지 워터마크", "일괄 이름 변경", "ZIP 다운로드"]
                  : ["JPG PNG WebP AVIF conversion", "BMP ICO SVG import", "Batch compression", "Batch resizing", "Crop, rotate & flip", "Text & image watermarks", "Batch renaming", "ZIP download"],
            },
            {
              "@type": "FAQPage",
              mainEntity: activeContent.faq.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
            {
              "@type": "HowTo",
              name: activeContent.aboutTitle,
              description: activeContent.aboutText,
              step: activeContent.steps.map((item, index) => ({
                "@type": "HowToStep",
                position: index + 1,
                name: item.title,
                text: item.text,
              })),
            },
            ...(!showHomeContent ? [{
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "首页", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: activeContent.title, item: absoluteUrl(`/tools/${activeContent.slug}`) },
              ],
            }] : []),
          ],
        }) }}
      />
      {items.length > 0 && !panelVisible && !locked && (
        <button
          type="button"
          className={`fab-action${!busy && !done.length ? " attention" : ""}`}
          onClick={() => {
            if (busy || zipBusy) return;
            if (done.length) {
              if (done.length > 1) downloadZip();
              else if (done[0]) downloadOne(done[0]);
            } else {
              processAll();
            }
          }}
          aria-label={zipBusy ? L("正在打包", "Packing") : done.length ? L("下载结果", "Download results") : L("开始处理", "Start processing")}
        >
          {zipBusy
            ? L("打包中…", "Packing…")
            : busy
              ? L(`处理中 ${Math.min(processedCount + 1, items.length)}/${items.length}`, `Processing ${Math.min(processedCount + 1, items.length)}/${items.length}`)
              : done.length
                ? L("下载结果 ↓", "Download results ↓")
                : L(`开始处理 →`, "Start →")}
        </button>
      )}
    </main>
  );
}
