import { createGuidePage } from "@/app/guides/guide-page";

const page = createGuidePage("crop-images-to-square");

export const generateStaticParams = page.generateStaticParams;
export const generateMetadata = page.generateMetadata;
export default page.Page;
