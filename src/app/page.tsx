import Studio from "@/components/studio";
import pages from "@/data/pages.json";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(pages.pages.home);

export default function Home() {
  return <Studio />;
}
