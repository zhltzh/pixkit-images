import { createGuidePage } from "@/app/guides/guide-page";

const page = createGuidePage("jpg-png-webp-conversion");

export const generateStaticParams = page.generateStaticParams;
export const generateMetadata = page.generateMetadata;
export default page.Page;
