import type { ReactNode } from "react";

import * as resize from "./batch-resize-images";
import * as compress from "./compress-image-to-200kb";
import * as conversion from "./jpg-png-webp-conversion";
import * as crop from "./crop-images-to-square";
import * as watermark from "./add-watermark-to-images";
import * as rename from "./batch-rename-images";

export interface GuideBody {
  BodyZh: (props: { locale: string }) => ReactNode;
  BodyEn: (props: { locale: string }) => ReactNode;
  faqZh: { q: string; a: string }[];
  faqEn: { q: string; a: string }[];
}

export const GUIDE_BODIES: Record<string, GuideBody> = {
  "batch-resize-images": resize,
  "compress-image-to-200kb": compress,
  "jpg-png-webp-conversion": conversion,
  "crop-images-to-square": crop,
  "add-watermark-to-images": watermark,
  "batch-rename-images": rename,
};
