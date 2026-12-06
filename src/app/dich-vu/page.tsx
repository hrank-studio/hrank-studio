import Image from "next/image";
import pages from "@/data/pages.json";
import { pageMetadata } from "@/lib/seo";
import { ArrowLink, Breadcrumbs, ContactBand, PageSeo, ServiceCards, SectionSignal } from "@/components/page-parts";

export const metadata = pageMetadata(pages.pages.services);

export default function ServicesPage() {
  return <>
    <PageSeo {...pages.pages.services} title="Dịch vụ" />
    <section className="container editorial-intro"><Breadcrumbs items={[{ label: "Dịch vụ", href: "/dich-vu" }]} /><div className="editorial-heading" data-reveal><div><p className="eyebrow">Từ được tìm thấy đến được lựa chọn</p><h1>Dịch vụ <br /><span>của HRank.</span></h1></div><div><p className="lead">Một hệ thống hiện diện.<br />Không phải những kênh rời rạc.</p><p className="muted">Mỗi giải pháp giải quyết một điểm chạm khác nhau. Bạn có thể bắt đầu từ một nhu cầu cụ thể, rồi mở rộng khi doanh nghiệp sẵn sàng.</p><ArrowLink href="/bang-gia">Xem các gói kết hợp</ArrowLink></div></div><SectionSignal variant="circuit" /></section>
    <div className="service-panorama"><Image src="/images/studio.jpg" alt="Không gian làm việc với máy tính và cây xanh" fill sizes="100vw" preload /><p>Rõ thông tin. Đúng điểm chạm.</p></div>
    <section className="section container"><div className="section-heading heading-split" data-reveal><h2>Chọn điểm bắt đầu.</h2><p>Tìm hiểu phạm vi, cách làm và điều cần chuẩn bị cho từng dịch vụ.</p></div><ServiceCards /></section>
    <section className="section container decision-section"><div data-reveal><p className="eyebrow">Chưa biết chọn gì?</p><h2>Bắt đầu bằng<br />một câu hỏi.</h2></div><div className="decision-list">{pages.serviceDetails.map((service) => <div key={service.slug} data-reveal><p>{service.shortTitle}</p><ArrowLink href={`/dich-vu/${service.slug}`}>{service.title}</ArrowLink></div>)}</div></section>
    <ContactBand />
  </>;
}
