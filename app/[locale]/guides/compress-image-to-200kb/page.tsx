import { createGuidePage } from "@/app/guides/guide-page";

const page = createGuidePage("compress-image-to-200kb");

export const generateStaticParams = page.generateStaticParams;
export const generateMetadata = page.generateMetadata;
export default page.Page;
