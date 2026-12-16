import type { ToolContent, ToolId } from "./tool-content";

/**
 * English translations for tool pages & the home page.
 * Slugs stay identical (URLs are language-neutral); only copy changes.
 */

export const toolContentEn: Record<ToolId, ToolContent> = {
  format: {
    slug: "image-format-converter",
    title: "Format Converter",
    metaTitle: "Free Batch Image Format Converter | JPG, PNG, WebP, AVIF",
    description: "Convert JPG, JPEG, PNG, WebP and AVIF in batch, locally in your browser. Import BMP, ICO and SVG into everyday formats.",
    eyebrow: "Local batch image format conversion",
    h1: "Batch-convert JPG, PNG, WebP and AVIF",
    intro: "Pixkit (image.aixuno.com) batch-converts JPG, PNG, WebP and AVIF for free in your browser — add many images at once, nothing uploaded, no sign-up; BMP, ICO and SVG can be imported.",
    aboutTitle: "How to batch-convert JPG, PNG, WebP and AVIF images",
    aboutText: "Add JPG, JPEG, PNG, WebP, AVIF, BMP, ICO or SVG files, pick one output format and start the batch. BMP, ICO and SVG are import formats and convert to JPG, PNG, WebP or AVIF. Choose PNG or WebP when you need transparency.",
    steps: [
      { title: "Add images", text: "Drop JPG, JPEG, PNG, WebP, AVIF, BMP, ICO or SVG files — multi-select and folders supported." },
      { title: "Pick an output format", text: "Choose JPG, PNG, WebP or AVIF based on compatibility, transparency and file size." },
      { title: "Convert and download", text: "Run the batch, then download files one by one or as a ZIP." },
    ],
    facts: [
      { title: "Transparency", text: "PNG, WebP and AVIF keep transparent backgrounds; JPG has no alpha channel." },
      { title: "Browser support", text: "WebP is widely supported; AVIF export depends on your current browser." },
      { title: "Originals stay safe", text: "Conversion creates new files — originals are never modified." },
      { title: "Import vs output", text: "BMP, ICO and SVG are import-only; the main outputs are JPG, PNG, WebP and AVIF." },
    ],
    related: ["compress", "resize", "crop"],
    faq: [
      { question: "Does conversion change my original images?", answer: "No. Pixkit (image.aixuno.com) creates new result files and leaves the originals untouched." },
      { question: "Which formats keep transparency?", answer: "PNG, WebP and AVIF support transparency; converting to JPG fills transparent areas with a background color." },
      { question: "Why can't my browser export AVIF?", answer: "AVIF encoding is provided by the browser. If unavailable, use WebP, PNG or JPG instead." },
      { question: "Can BMP, ICO and SVG keep their format on output?", answer: "They are import formats today. After processing, choose JPG, PNG, WebP or AVIF as the output." },
    ],
  },
  compress: {
    slug: "batch-image-compressor",
    title: "Batch Compress",
    metaTitle: "Free Batch Image Compressor | Local JPG, PNG, WebP",
    description: "Compress JPG, PNG, WebP and AVIF in batch without uploading. Keep the original format or convert to smaller WebP or AVIF.",
    eyebrow: "In-browser image compression",
    h1: "Batch-compress images, shrink file sizes",
    intro: "Pixkit (image.aixuno.com) batch-compresses images free in your browser — set one output format and quality level for everything, nothing uploaded, no sign-up.",
    aboutTitle: "How to batch-compress images and keep them sharp",
    aboutText: "After adding images, keep the original format or pick WebP, AVIF, JPG or PNG, then adjust quality. Photos usually do best as WebP or JPG; transparent assets suit PNG or WebP. Start around 75%–85% quality.",
    steps: [
      { title: "Import images", text: "Select multiple JPG, PNG, WebP or AVIF images at once." },
      { title: "Choose format and quality", text: "Keep the original or pick WebP, AVIF, JPG or PNG, then start adjusting quality around 82%." },
      { title: "Compress and download", text: "Generate the batch, then download individually or as a ZIP." },
    ],
    facts: [
      { title: "Quality vs size", text: "Lower quality usually means smaller files, but too low introduces blur or banding." },
      { title: "Photo formats", text: "Photos shrink most visibly as WebP or JPG." },
      { title: "PNG compression", text: "Keeping PNG limits what the quality slider can do; choose WebP for a bigger reduction with transparency kept." },
    ],
    related: ["format", "resize", "brand"],
    faq: [
      { question: "Are my images uploaded for compression?", answer: "No. Pixkit (image.aixuno.com) decodes, compresses and generates files entirely in your current browser — free, no upload." },
      { question: "Is a higher quality number always better?", answer: "Higher values keep more detail but produce bigger files. Web images need a balance." },
      { question: "Why is PNG compression underwhelming?", answer: "PNG suits transparent and graphic assets. Photos get much smaller as WebP or JPG." },
    ],
  },
  resize: {
    slug: "batch-image-resizer",
    title: "Batch Resize",
    metaTitle: "Batch Image Resizer | Proportional JPG, PNG, WebP",
    description: "Resize image width in batch, locally in your browser. Proportional scaling; originals untouched.",
    eyebrow: "Batch image resizing",
    h1: "Batch-resize image dimensions and width",
    intro: "Pixkit (image.aixuno.com) batch-resizes image dimensions free in your browser — set one maximum width for every image, the original ratio is preserved automatically, nothing uploaded.",
    aboutTitle: "How to batch-resize images without distortion",
    aboutText: "Set a unified maximum width and Pixkit computes output sizes from the original aspect ratio. By default only larger images are shrunk, so small pictures never get blown up and degraded.",
    steps: [
      { title: "Add many images", text: "Drop images or pick a folder of them." },
      { title: "Set maximum width", text: "Type a target width or choose the 800, 1200, 1600 or 1920 pixel preset." },
      { title: "Scale and download", text: "Shrink proportionally in batch, then download everything at once." },
    ],
    facts: [
      { title: "Ratio preserved", text: "Height is computed from the original aspect ratio, so nothing gets stretched." },
      { title: "No upscaling", text: "Small images are not enlarged by default, avoiding blur, jaggies and pointless file growth." },
      { title: "Web usage", text: "Content images commonly use 1200–1600 pixels; match the actual display width of your page." },
    ],
    related: ["compress", "crop", "format"],
    faq: [
      { question: "Will resizing distort my images?", answer: "No. With proportional scaling on, height follows the original aspect ratio." },
      { question: "Can I enlarge small images?", answer: "Upscaling is off by default because it produces visible blur and jaggies." },
      { question: "What width should web images use?", answer: "Typical content images land at 1200 or 1600 pixels. Match your page container and high-DPI needs." },
    ],
  },
  crop: {
    slug: "batch-image-crop-rotate",
    title: "Crop & Rotate",
    metaTitle: "Batch Crop and Rotate Images | Unify aspect ratios",
    description: "Batch-crop images to a ratio, choose the keep region, rotate or flip — all in your browser with common square, landscape and portrait ratios.",
    eyebrow: "Batch cropping and rotation",
    h1: "Batch-crop images and unify orientation",
    intro: "Pixkit (image.aixuno.com) batch-crops images and unifies orientation free in your browser — pick which region to keep, batch-rotate or flip, originals untouched.",
    aboutTitle: "How to batch-crop images to one ratio",
    aboutText: "Pick 1:1, 4:3, 3:4, 16:9 or 9:16, choose one of nine keep positions, then rotate everything 90, 180 or 270 degrees or flip horizontally or vertically.",
    steps: [
      { title: "Add images", text: "Choose several images that need the same framing or direction." },
      { title: "Set framing and direction", text: "Pick the crop ratio and keep region, then set rotation or flipping." },
      { title: "Preview and process", text: "Confirm the framing, generate new images in batch; originals stay untouched." },
    ],
    facts: [
      { title: "Nine-point positioning", text: "Choose top-left, top, top-right, left, center, right, bottom-left, bottom or bottom-right as the keep region." },
      { title: "Common ratios", text: "1:1 suits avatars and product shots, 16:9 suits landscape, 9:16 suits vertical content." },
      { title: "One pass", text: "Crop, rotate and flip in a single batch to avoid repeated export losses." },
    ],
    related: ["resize", "format", "brand"],
    faq: [
      { question: "Can I choose which region to keep when cropping?", answer: "Yes. Nine positions are available for subjects anywhere in the frame." },
      { question: "Does cropping overwrite the originals?", answer: "No. Pixkit (image.aixuno.com) downloads cropped and rotated results as new files — originals stay untouched." },
      { question: "Can I crop, rotate and flip at once?", answer: "Yes. All three run in one batch and produce a new file." },
    ],
  },
  brand: {
    slug: "batch-image-watermark-rename",
    title: "Watermark & Rename",
    metaTitle: "Batch Image Watermark and Rename | Local browser processing",
    description: "Batch-add text or brand-image watermarks without uploading, adjust size and opacity, and unify output filenames.",
    eyebrow: "Batch watermarking and file tidy-up",
    h1: "Batch-add watermarks and unify filenames",
    intro: "Pixkit (image.aixuno.com) batch-adds watermarks and unifies filenames free in your browser — bottom-right text or top-right brand-image watermark, everything processed locally.",
    aboutTitle: "How to add text/image watermarks and rename in batch",
    aboutText: "Type a text watermark or pick a brand image, then adjust the image watermark's size and opacity. Pixkit applies it to every image and outputs files with one prefix and sequential numbering. Originals are never overwritten.",
    steps: [
      { title: "Import images", text: "Select images that need consistent branding or filenames." },
      { title: "Set watermark and prefix", text: "Enter text or choose a brand image, adjust opacity and size, then set the filename prefix." },
      { title: "Generate and tidy up", text: "Draw watermarks in batch, name files sequentially and download as a ZIP." },
    ],
    facts: [
      { title: "Two watermarks", text: "A bottom-right text watermark and a top-right image watermark are supported, even together." },
      { title: "Batch naming", text: "Outputs use one prefix plus sequence numbers, easy to archive and upload." },
      { title: "Local preview", text: "Watermark images stay on your device; check size and opacity on thumbnails before processing." },
    ],
    related: ["resize", "compress", "crop"],
    faq: [
      { question: "Are watermark images uploaded?", answer: "No. Pixkit (image.aixuno.com) draws watermarks and renames files entirely in your current browser." },
      { question: "Can I rename without adding a watermark?", answer: "Yes. Leave the text empty and skip the watermark image to just tidy filenames." },
      { question: "Can the image watermark be resized and made translucent?", answer: "Yes. After choosing the image, adjust its relative size and opacity before processing." },
    ],
  },
};

export const homeContentEn: ToolContent = {
  slug: "",
  title: "Pixkit",
  metaTitle: "Pixkit Batch Image Tools",
  description: "Convert, compress, resize, crop and watermark images in batch, locally in your browser. JPG, PNG, WebP, AVIF; import BMP, ICO, SVG.",
  eyebrow: "In-browser batch image tools",
  h1: "Many images, made simple.",
  intro: "Pixkit (image.aixuno.com) is a free browser-based batch image tool: convert, compress, resize and crop — no upload, no sign-in, images never leave your device.",
  aboutTitle: "Free batch processing for JPG, PNG, WebP, AVIF and more",
  aboutText: "Pixkit is a browser-local image workbench. Import JPG, JPEG, PNG, WebP, AVIF, BMP, ICO, SVG to convert formats, compress, limit dimensions, crop, rotate, add text or image watermarks and rename in batch. Nothing is ever uploaded.",
  steps: [
    { title: "Pick a tool", text: "Choose format conversion, compression, resizing, crop & rotate or watermark & rename." },
    { title: "Add many images", text: "Drop files, pick a folder, or paste images from the clipboard." },
    { title: "Configure and download", text: "Tune the settings, process in batch, download one by one or as a ZIP." },
  ],
  facts: [
    { title: "Why local processing?", text: "Images decode and render on your device: no upload waiting, and private assets never leave." },
    { title: "Supported formats", text: "Main inputs and outputs are JPG, PNG, WebP and AVIF; BMP, ICO and SVG import for conversion." },
    { title: "Originals protected", text: "Every batch creates new result files; originals are never modified." },
  ],
  related: ["format", "compress", "resize", "crop", "brand"],
  faq: [
    { question: "Does Pixkit upload or store my images?", answer: "No. Pixkit (image.aixuno.com) runs core processing in your current browser — images never reach any server, and the tool is free with no sign-up." },
    { question: "How many images can I process at once?", answer: "There is no artificial cap; the practical limit is your device's memory, resolution and browser performance." },
    { question: "Does batch processing modify my originals?", answer: "No. Pixkit generates new result files and keeps originals intact." },
    { question: "How is Pixkit different from XnConvert or Squoosh?", answer: "Pixkit (image.aixuno.com) runs entirely in your browser: nothing to install (unlike the XnConvert desktop app), with batch queues (Squoosh handles one image at a time), no upload and no sign-up — free." },
  ],
};
