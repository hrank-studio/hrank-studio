import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs, PageSeo, SectionSignal } from "@/components/page-parts";
import ContactBrief from "@/components/contact-brief";
import Icon from "@/components/icon";

export const metadata = pageMetadata(pages.pages.contact);

export default function ContactPage() {
  return <>
    <PageSeo {...pages.pages.contact} title="Liên hệ" />
    <section className="container contact-page"><Breadcrumbs items={[{ label: "Liên hệ", href: "/lien-he" }]} /><div className="contact-page-grid"><div className="contact-page-copy" data-reveal><p className="eyebrow">Trao đổi cùng HRank</p><h1>Liên hệ <br />HRank Studio.</h1><p className="lead">{pages.contact.title}</p><p className="muted">{pages.contact.description}</p><div className="contact-channel-list"><a href={content.brand.zalo} target="_blank" rel="noopener noreferrer"><div><span>Trò chuyện qua Zalo</span><strong>Nhắn cho HRank</strong></div><Icon name="arrow" size={24} /></a><a href={`tel:${content.brand.phoneHref}`}><div><span>Gọi trực tiếp</span><strong>{content.brand.phone}</strong></div><Icon name="phone" size={24} /></a></div><div className="contact-checklist"><h2>Bạn có thể chuẩn bị</h2><ul>{pages.contact.checklist.map((item) => <li key={item}><Icon name="check" size={17} />{item}</li>)}</ul></div></div><div data-reveal><ContactBrief /></div></div><SectionSignal variant="circuit" /></section>
  </>;
}
