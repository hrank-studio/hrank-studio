import Image from "next/image";
import type data from "@/data/studio.json";
import Icon from "./icon";

export default function ServiceSolutions({ content }: { content: typeof data }) {
  return (
    <section id="services" className="section services-section site-container" aria-labelledby="services-title">
      <div className="section-heading"><div><p className="eyebrow">GIẢI PHÁP CỦA HRANK</p><h2 id="services-title">Bạn đang vướng ở đâu?</h2></div></div>
      <div id="impact" className="service-grid">
        {content.services.map((service, index) => {
          const visual = content.media.services.find((item) => item.id === service.id);
          return (
            <article className="service-card" key={service.id}>
              {visual && <div className="service-image"><Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 700px) 100vw, 33vw" /><span className="service-number">0{index + 1}</span></div>}
              <div className="service-copy">
                <p className="service-problem">{service.promise}</p>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <a href={content.brand.zalo} target="_blank" rel="noopener noreferrer" aria-label={`Tư vấn ${service.name}`}><span>Trao đổi với HRank</span><span className="circle-arrow"><Icon name="arrow" size={18} /></span></a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
