import Link from "next/link";
import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs, ContactBand, Faq, PageSeo, SectionSignal } from "@/components/page-parts";
import Icon from "@/components/icon";

export const metadata = pageMetadata(pages.pages.pricing);
const money = (amount: number) => new Intl.NumberFormat("vi-VN").format(amount);
const comparison = [
  { label: "Phí triển khai ban đầu", values: content.plans.map((plan) => `${money(plan.price)}đ`) },
  { label: "Phí duy trì / tháng", values: content.plans.map((plan) => `${money(plan.maintenance)}đ`) },
  { label: "Từ khóa địa phương", values: content.plans.map((plan) => plan.features[0]) },
  { label: "Nền tảng website", values: content.plans.map((plan) => plan.features[1]) },
  { label: "Lựa chọn từ khóa", values: ["Ngẫu nhiên trong danh sách đề xuất", "Tự chọn trong danh sách tư vấn", "Tự chọn trong danh sách tư vấn"] },
  { label: "Nhịp đăng nội dung", values: content.plans.map((plan) => plan.features[2]) },
];

export default function PricingPage() {
  return <>
    <PageSeo {...pages.pages.pricing} title="Bảng giá" />
    <section className="container pricing-intro"><Breadcrumbs items={[{ label: "Bảng giá", href: "/bang-gia" }]} /><div className="pricing-intro-inner" data-reveal><p className="eyebrow">Một khoản đầu tư, một phạm vi rõ ràng</p><h1>Bảng giá dịch vụ.</h1><p className="lead">Bắt đầu vừa sức.<br />Phát triển đúng lúc.</p><p className="muted">Phí triển khai và duy trì được tách riêng.<br />Chọn theo nhu cầu, không theo lời hứa thứ hạng.</p></div><SectionSignal variant="orbit" /></section>
    <section className="container pricing-section" id="pricing" aria-label="Các gói dịch vụ"><div className="pricing-grid">{content.plans.map((plan, index) => <article id={plan.id} className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.id} data-reveal data-delay={index * 55}>
      <div className="plan-top"><Icon name={plan.featured ? "layers" : plan.id === "starter" ? "leaf" : "spark"} size={25} />{plan.featured && <span>HRank đề xuất</span>}</div><h2>{plan.name}</h2><p className="plan-subtitle">{plan.subtitle}</p><p className="plan-price">{money(plan.price)}<small>đ</small></p><p className="setup-label">Triển khai ban đầu</p><p className="maintenance">Duy trì <strong>{money(plan.maintenance)}đ</strong> / tháng</p><Link href="/lien-he#brief" className={`button ${plan.featured ? "button-gold" : "button-outline"}`} aria-label={`Tư vấn gói ${plan.name}`}>Tư vấn gói này<Icon name="arrow" size={18} /></Link><ul className="plan-features">{plan.features.map((feature) => <li key={feature}><Icon name="check" size={16} /><span>{feature}</span></li>)}</ul><p className="plan-note">{plan.note}</p>
    </article>)}</div><p className="pricing-caption">2 / 4 / 8 là số từ khóa triển khai, không phải vị trí xếp hạng.</p></section>
    <section className="section container"><div className="section-heading" data-reveal><p className="eyebrow">Nhìn rõ sự khác biệt</p><h2>So sánh trong một lượt xem.</h2></div><div className="comparison-scroll" tabIndex={0} role="region" aria-label="Bảng so sánh các gói, có thể cuộn ngang trên điện thoại"><table className="comparison-table"><caption className="sr-only">So sánh chi phí và phạm vi ba gói dịch vụ HRank</caption><thead><tr><th scope="col">Hạng mục</th>{content.plans.map((plan) => <th scope="col" key={plan.id}>{plan.name}</th>)}</tr></thead><tbody>{comparison.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={index}>{value}</td>)}</tr>)}</tbody></table></div></section>
    <section className="section container pricing-conditions" data-reveal><div><p className="eyebrow">Minh bạch từ đầu</p><h2>Chi phí &<br />điều kiện.</h2></div><div><ul>{content.pricingNotes.map((note) => <li key={note}>{note}</li>)}</ul><p>“Lên top” cần được xác định bằng vị trí mục tiêu, khu vực đo và cách theo dõi trước khi triển khai. Không cam kết thứ hạng hoặc thời hạn cố định trên website này.</p><p>Nền tảng đăng tin, quy trình duyệt nội dung, nguồn liên kết và quyền bàn giao tên miền/website cần được xác nhận trong đề xuất. Số lượng backlink không phải bảo đảm chất lượng hay kết quả SEO.</p></div></section>
    <Faq /><ContactBand />
  </>;
}
