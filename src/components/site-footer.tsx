import Link from "next/link";
import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import BrandLogo from "./brand-logo";
import Icon from "./icon";

export default function SiteFooter() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-main"><div className="footer-brand"><Link href="/" aria-label="HRank Studio - Trang chủ"><BrandLogo /></Link><p>Đội ngũ nhỏ. Giá trị thực.<br />Cùng bạn đi xa.</p></div>
      <div><h2>Khám phá HRank</h2><nav aria-label="Điều hướng footer">{pages.navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav></div>
      <div><h2>Giải pháp</h2><nav aria-label="Dịch vụ footer">{pages.serviceDetails.map((service) => <Link key={service.slug} href={`/dich-vu/${service.slug}`}>{service.title}</Link>)}</nav></div>
      <div><h2>Cùng kết nối</h2><a className="footer-phone" href={`tel:${content.brand.phoneHref}`}>{content.brand.phone}</a><a className="text-link" href={content.brand.zalo} target="_blank" rel="noopener noreferrer">Trò chuyện trên Zalo <Icon name="arrow" size={16} /></a><p>Gửi link Google Maps hoặc website<br />để bắt đầu đúng trọng tâm.</p></div>
    </div>
    <div className="footer-bottom"><p>© 2026 HRank Studio.</p><p>{content.media.credit}</p><a href="#main" aria-label="Về đầu nội dung"><Icon name="up" size={18} /></a></div>
  </div></footer>;
}
