import Image from "next/image";
import pages from "@/data/pages.json";
import { pageMetadata } from "@/lib/seo";
import { ArrowLink, Breadcrumbs, ContactBand, PageSeo, Process } from "@/components/page-parts";

export const metadata = pageMetadata(pages.pages.about);

export default function AboutPage() {
  return <>
    <PageSeo {...pages.pages.about} title="Về HRank" />
    <section className="about-intro container"><Breadcrumbs items={[{ label: "Về HRank", href: "/ve-hrank" }]} /><div data-reveal><p className="eyebrow">Hiện diện để được chọn</p><h1>{pages.about.title}</h1><p className="about-manifesto preserve-lines">{pages.about.headline}</p></div><div className="about-intro-bottom" data-reveal><p>{pages.about.description}</p><ArrowLink href="#principles">Điều chúng tôi theo đuổi</ArrowLink></div></section>
    <figure className="about-image"><Image src="/images/studio.jpg" alt="Không gian làm việc với bàn gỗ, cây xanh và ánh sáng tự nhiên; ảnh minh họa, không phải văn phòng HRank" fill sizes="100vw" preload /><figcaption>Không gian làm việc · Ảnh minh họa</figcaption></figure>
    <section className="section container about-story" id="principles"><div data-reveal><p className="eyebrow">Cùng doanh nghiệp địa phương</p><h2>Làm đúng điều cần.<br />Nói rõ điều làm.</h2><p className="lead">{pages.about.story}</p></div><div className="principle-list">{pages.about.principles.map((item) => <article key={item.title} data-reveal><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section>
    <Process /><ContactBand />
  </>;
}
