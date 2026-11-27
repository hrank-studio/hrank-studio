import ServicePage from "@/components/service-page";
import { getService } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const service = getService("thiet-ke-website");
export const metadata = pageMetadata({ path: `/dich-vu/${service.slug}`, title: service.title, description: service.seoDescription });
export default function Page() { return <ServicePage service={service} />; }
