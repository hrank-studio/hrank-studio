import type content from "@/data/studio.json";
import Icon from "./icon";

export default function HeroIntroduction({ brand }: { brand: typeof content.brand }) {
  return (
    <div className="hero-introduction">
      <p className="eyebrow">HRANK STUDIO / HIỆN DIỆN ĐỂ ĐƯỢC CHỌN</p>
      <h1 id="hero-title">Khách đang tìm.{" "}<span>Đừng để họ <em>bỏ lỡ bạn.</em></span></h1>
      <p className="hero-summary">SEO Google Map, website & nội dung.<br />Đúng nơi khách tìm. Đúng lúc khách cần.</p>
      <div className="hero-actions">
        <a id="hero-primary-action" className="button button-primary" href={brand.zalo} target="_blank" rel="noopener noreferrer">Bắt đầu cùng HRank<Icon name="arrow" size={18} /></a>
      </div>
    </div>
  );
}
