"use client";

import { useState, useSyncExternalStore } from "react";
import content from "@/data/studio.json";
import pages from "@/data/pages.json";
import Icon from "./icon";

const subscribe = () => () => {};

export default function ContactBrief() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [copiedMessage, setCopiedMessage] = useState("");
  return <div className="brief-tool" id="brief"><h2>Chuẩn bị lời nhắn.</h2><p className="muted">Vài thông tin nhỏ để cuộc trò chuyện đi đúng hướng.</p>
    <noscript><p>Công cụ tạo lời nhắn cần JavaScript. Bạn vẫn có thể liên hệ trực tiếp qua Zalo hoặc điện thoại ở bên cạnh.</p></noscript>
    <form onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const business = String(data.get("business")).trim();
      const businessInput = event.currentTarget.elements.namedItem("business") as HTMLInputElement;
      if (!business) { businessInput.setCustomValidity("Vui lòng nhập tên doanh nghiệp."); businessInput.reportValidity(); return; }
      setMessage(`Chào HRank Studio!\nDoanh nghiệp: ${String(data.get("business")).trim()}\nQuan tâm: ${data.get("service")}\nLink hiện có: ${String(data.get("link")).trim() || "Chưa có"}\nNhu cầu: ${String(data.get("need")).trim() || "Mình muốn được tư vấn hướng đi phù hợp."}`);
      setStatus("Đã tạo lời nhắn. Sao chép nội dung và gửi cho HRank qua Zalo.");
      setCopiedMessage("");
    }}>
      <fieldset disabled={!ready}>
      <label htmlFor="business">Tên doanh nghiệp <span aria-hidden="true">*</span></label><input id="business" name="business" autoComplete="organization" required maxLength={160} placeholder="Tên doanh nghiệp của bạn" onInput={(event) => event.currentTarget.setCustomValidity("")} />
      <label htmlFor="service">Bạn đang quan tâm</label><select id="service" name="service"><option>Chưa rõ, cần tư vấn</option>{pages.serviceDetails.map((service) => <option key={service.id}>{service.title}</option>)}</select>
      <label htmlFor="link">Link Google Maps hoặc website</label><input id="link" name="link" type="url" inputMode="url" autoComplete="url" maxLength={1000} placeholder="https://..." />
      <label htmlFor="need">Điều bạn muốn cải thiện</label><textarea id="need" name="need" rows={3} maxLength={1500} placeholder="Chia sẻ một chút về nhu cầu hiện tại..." />
      <p className="brief-notice" id="brief-notice">{pages.contact.briefNotice}</p><button className="button button-dark" type="submit" aria-describedby="brief-notice">Tạo lời nhắn tư vấn<Icon name="right" size={18} /></button>
      </fieldset>
    </form>
    {message && <div className="brief-result"><label htmlFor="generated-brief">Lời nhắn của bạn</label><textarea id="generated-brief" value={message} onChange={(event) => setMessage(event.target.value)} rows={7} /><div className="brief-actions"><button className="button button-outline" onClick={async () => { try { await navigator.clipboard.writeText(message); setCopiedMessage(message); setStatus("Đã sao chép. Bạn có thể dán và gửi trong Zalo."); } catch { setCopiedMessage(""); setStatus("Không thể sao chép tự động. Hãy chọn và sao chép nội dung trong ô lời nhắn."); } }}>{copiedMessage === message ? "Đã sao chép" : "Sao chép"} <Icon name={copiedMessage === message ? "check" : "copy"} size={17} /></button><a className="text-link" href={content.brand.zalo} target="_blank" rel="noopener noreferrer">Mở Zalo<Icon name="arrow" size={17} /></a></div></div>}
    <p role="status" className="brief-status">{status}</p>
  </div>;
}
