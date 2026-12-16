import { createGuidePage } from "@/app/guides/guide-page";

const page = createGuidePage("add-watermark-to-images");

export const generateStaticParams = page.generateStaticParams;
export const generateMetadata = page.generateMetadata;
export default page.Page;
