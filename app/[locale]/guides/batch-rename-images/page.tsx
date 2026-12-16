import { createGuidePage } from "@/app/guides/guide-page";

const page = createGuidePage("batch-rename-images");

export const generateStaticParams = page.generateStaticParams;
export const generateMetadata = page.generateMetadata;
export default page.Page;
